from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, StreamingResponse
import pandas as pd
import numpy as np
from typing import List, Dict, Optional
import json
from datetime import datetime
import asyncio
import os
import sqlite3
from pathlib import Path

app = FastAPI(title="MediaShift AI Dashboard API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database setup
DATABASE_PATH = "ai_dashboard.db"

def init_database():
    """Initialize SQLite database and load data from CSV"""
    try:
        # Load CSV data - look in parent directory first
        csv_path = "../Global_AI_Content_Impact_Dataset.csv"
        if not os.path.exists(csv_path):
            csv_path = "Global_AI_Content_Impact_Dataset.csv"
        
        df = pd.read_csv(csv_path)
        
        # Create SQLite connection
        conn = sqlite3.connect(DATABASE_PATH)
        
        # Create table
        df.to_sql('ai_impact_data', conn, if_exists='replace', index=False)
        
        # Create indexes for better performance
        conn.execute("CREATE INDEX IF NOT EXISTS idx_country ON ai_impact_data(Country)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_industry ON ai_impact_data(Industry)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_year ON ai_impact_data(Year)")
        
        conn.close()
        print(f"Database initialized with {len(df)} records")
        return df
    except Exception as e:
        print(f"Error initializing database: {e}")
        return pd.DataFrame()

def get_database_connection():
    """Get database connection"""
    return sqlite3.connect(DATABASE_PATH)

def load_dataset():
    """Load dataset from database or CSV fallback"""
    try:
        conn = get_database_connection()
        df = pd.read_sql_query("SELECT * FROM ai_impact_data", conn)
        conn.close()
        return df
    except Exception as e:
        print(f"Error loading from database: {e}")
        # Fallback to CSV
        try:
            csv_path = "Global_AI_Content_Impact_Dataset.csv"
            if not os.path.exists(csv_path):
                csv_path = "../Global_AI_Content_Impact_Dataset.csv"
            return pd.read_csv(csv_path)
        except Exception as csv_error:
            print(f"Error loading CSV: {csv_error}")
            return pd.DataFrame()

# Initialize database and load dataset
dataset = init_database()
CSV_PATHS = [
    "../Global_AI_Content_Impact_Dataset.csv",
    "Global_AI_Content_Impact_Dataset.csv"
]
last_csv_mtime = None

def get_csv_path():
    for p in CSV_PATHS:
        if os.path.exists(p):
            return p
    return None

def get_file_mtime(path: str) -> Optional[float]:
    try:
        return os.path.getmtime(path)
    except Exception:
        return None

@app.get("/")
async def root():
    return {"message": "MediaShift AI Dashboard API", "status": "running"}

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.get("/api/dataset/info")
async def get_dataset_info():
    """Get basic information about the dataset"""
    if dataset.empty:
        raise HTTPException(status_code=404, detail="Dataset not found")
    
    return {
        "total_records": len(dataset),
        "columns": list(dataset.columns),
        "countries": sorted(dataset['Country'].unique().tolist()),
        "industries": sorted(dataset['Industry'].unique().tolist()),
        "years": sorted(dataset['Year'].unique().tolist()),
        "ai_tools": sorted(dataset['Top AI Tools Used'].unique().tolist()),
        "regulation_status": sorted(dataset['Regulation Status'].unique().tolist())
    }

@app.get("/api/dataset")
async def get_dataset(
    country: Optional[str] = None,
    industry: Optional[str] = None,
    year: Optional[int] = None,
    limit: int = 1000
):
    """Get filtered dataset"""
    if dataset.empty:
        raise HTTPException(status_code=404, detail="Dataset not found")
    
    filtered_df = dataset.copy()
    
    if country:
        filtered_df = filtered_df[filtered_df['Country'] == country]
    if industry:
        filtered_df = filtered_df[filtered_df['Industry'] == industry]
    if year:
        filtered_df = filtered_df[filtered_df['Year'] == year]
    
    # Convert to JSON serializable format
    result = filtered_df.head(limit).to_dict('records')
    return {"data": result, "total": len(filtered_df)}

def _apply_filters(df: pd.DataFrame, country: Optional[str], industry: Optional[str], year: Optional[int]) -> pd.DataFrame:
    filtered = df
    if country:
        filtered = filtered[filtered['Country'] == country]
    if industry:
        filtered = filtered[filtered['Industry'] == industry]
    if year is not None:
        filtered = filtered[filtered['Year'] == year]
    return filtered

def _filtered_or_fallback(df: pd.DataFrame, country: Optional[str], industry: Optional[str], year: Optional[int]):
    # Try exact filter, then relax progressively
    order = [
        (country, industry, year, 'country+industry+year'),
        (country, industry, None, 'country+industry'),
        (country, None, None, 'country'),
        (None, industry, None, 'industry'),
        (None, None, None, 'all')
    ]
    for c,i,y,label in order:
        f = _apply_filters(df, c, i, y)
        if not f.empty:
            return f, label
    return df, 'all'

@app.get("/api/analytics/summary")
async def get_analytics_summary(
    country: Optional[str] = None,
    industry: Optional[str] = None,
    year: Optional[int] = None,
    fallback: Optional[bool] = False,
):
    """Get comprehensive analytics summary"""
    if dataset.empty:
        raise HTTPException(status_code=404, detail="Dataset not found")
    
    # Apply filters
    requested = {"country": country, "industry": industry, "year": year}
    if fallback:
        filtered, fallback_used = _filtered_or_fallback(dataset, country, industry, year)
    else:
        filtered = _apply_filters(dataset, country, industry, year)
        fallback_used = 'none'

    # Safe statistics helper
    def safe_stats(df: pd.DataFrame, col: str) -> dict:
        if df.empty or col not in df.columns:
            return {"mean": 0.0, "median": 0.0, "min": 0.0, "max": 0.0, "std": 0.0}
        series = df[col]
        # Guard against NaNs and empty reductions
        try:
            mean_v = float(np.nan_to_num(series.mean(), nan=0.0))
        except Exception:
            mean_v = 0.0
        try:
            median_v = float(np.nan_to_num(series.median(), nan=0.0))
        except Exception:
            median_v = 0.0
        try:
            min_v = float(np.nan_to_num(series.min(), nan=0.0))
        except Exception:
            min_v = 0.0
        try:
            max_v = float(np.nan_to_num(series.max(), nan=0.0))
        except Exception:
            max_v = 0.0
        try:
            std_v = float(np.nan_to_num(series.std(), nan=0.0))
        except Exception:
            std_v = 0.0
        return {"mean": mean_v, "median": median_v, "min": min_v, "max": max_v, "std": std_v}

    # If strict mode and no data, return meta only
    if not fallback and filtered.empty:
        return {
            "ai_adoption": None,
            "content_volume": None,
            "job_loss": None,
            "revenue_increase": None,
            "collaboration_rate": None,
            "consumer_trust": None,
            "meta": {
                "rows": 0,
                "fallback": "none",
                "requested": requested
            }
        }

    # Basic statistics (NaN/empty safe)
    summary = {
        "ai_adoption": safe_stats(filtered, 'AI Adoption Rate (%)'),
        "content_volume": safe_stats(filtered, 'AI-Generated Content Volume (TBs per year)'),
        "job_loss": safe_stats(filtered, 'Job Loss Due to AI (%)'),
        "revenue_increase": safe_stats(filtered, 'Revenue Increase Due to AI (%)'),
        "collaboration_rate": safe_stats(filtered, 'Human-AI Collaboration Rate (%)'),
        "consumer_trust": safe_stats(filtered, 'Consumer Trust in AI (%)'),
        "meta": {
            "rows": int(len(filtered)),
            "fallback": fallback_used,
            "requested": requested
        }
    }
    
    return summary

@app.get("/api/analytics/by-country")
async def get_analytics_by_country(
    country: Optional[str] = None,
    industry: Optional[str] = None,
    year: Optional[int] = None,
):
    """Get analytics grouped by country"""
    if dataset.empty:
        raise HTTPException(status_code=404, detail="Dataset not found")
    
    filtered = dataset.copy()
    if country:
        filtered = filtered[filtered['Country'] == country]
    if industry:
        filtered = filtered[filtered['Industry'] == industry]
    if year is not None:
        filtered = filtered[filtered['Year'] == year]

    country_stats = filtered.groupby('Country').agg({
        'AI Adoption Rate (%)': ['mean', 'count'],
        'AI-Generated Content Volume (TBs per year)': 'mean',
        'Job Loss Due to AI (%)': 'mean',
        'Revenue Increase Due to AI (%)': 'mean',
        'Human-AI Collaboration Rate (%)': 'mean',
        'Consumer Trust in AI (%)': 'mean',
        'Market Share of AI Companies (%)': 'mean'
    }).round(2)
    
    # Flatten column names
    country_stats.columns = ['_'.join(col).strip() for col in country_stats.columns]
    country_stats = country_stats.reset_index()
    
    return {"data": country_stats.to_dict('records')}

@app.get("/api/analytics/by-industry")
async def get_analytics_by_industry(
    country: Optional[str] = None,
    industry: Optional[str] = None,
    year: Optional[int] = None,
):
    """Get analytics grouped by industry"""
    if dataset.empty:
        raise HTTPException(status_code=404, detail="Dataset not found")
    
    filtered = dataset.copy()
    if country:
        filtered = filtered[filtered['Country'] == country]
    if industry:
        filtered = filtered[filtered['Industry'] == industry]
    if year is not None:
        filtered = filtered[filtered['Year'] == year]

    industry_stats = filtered.groupby('Industry').agg({
        'AI Adoption Rate (%)': ['mean', 'count'],
        'AI-Generated Content Volume (TBs per year)': 'mean',
        'Job Loss Due to AI (%)': 'mean',
        'Revenue Increase Due to AI (%)': 'mean',
        'Human-AI Collaboration Rate (%)': 'mean',
        'Consumer Trust in AI (%)': 'mean',
        'Market Share of AI Companies (%)': 'mean'
    }).round(2)
    
    # Flatten column names
    industry_stats.columns = ['_'.join(col).strip() for col in industry_stats.columns]
    industry_stats = industry_stats.reset_index()
    
    return {"data": industry_stats.to_dict('records')}

@app.get("/api/analytics/by-year")
async def get_analytics_by_year(
    country: Optional[str] = None,
    industry: Optional[str] = None,
    year: Optional[int] = None,
):
    """Get analytics grouped by year"""
    if dataset.empty:
        raise HTTPException(status_code=404, detail="Dataset not found")
    
    filtered = dataset.copy()
    if country:
        filtered = filtered[filtered['Country'] == country]
    if industry:
        filtered = filtered[filtered['Industry'] == industry]
    if year is not None:
        filtered = filtered[filtered['Year'] == year]

    year_stats = filtered.groupby('Year').agg({
        'AI Adoption Rate (%)': 'mean',
        'AI-Generated Content Volume (TBs per year)': 'mean',
        'Job Loss Due to AI (%)': 'mean',
        'Revenue Increase Due to AI (%)': 'mean',
        'Human-AI Collaboration Rate (%)': 'mean',
        'Consumer Trust in AI (%)': 'mean',
        'Market Share of AI Companies (%)': 'mean'
    }).round(2)
    
    year_stats = year_stats.reset_index()
    
    return {"data": year_stats.to_dict('records')}

@app.get("/api/analytics/correlations")
async def get_correlations():
    """Get correlation matrix between key metrics"""
    if dataset.empty:
        raise HTTPException(status_code=404, detail="Dataset not found")
    
    # Select numeric columns for correlation
    numeric_cols = [
        'AI Adoption Rate (%)',
        'AI-Generated Content Volume (TBs per year)',
        'Job Loss Due to AI (%)',
        'Revenue Increase Due to AI (%)',
        'Human-AI Collaboration Rate (%)',
        'Consumer Trust in AI (%)',
        'Market Share of AI Companies (%)'
    ]
    
    corr_matrix = dataset[numeric_cols].corr()
    
    return {"correlations": corr_matrix.to_dict()}

@app.get("/api/analytics/top-performers")
async def get_top_performers(
    country: Optional[str] = None,
    industry: Optional[str] = None,
    year: Optional[int] = None,
):
    """Get top performing countries and industries"""
    if dataset.empty:
        raise HTTPException(status_code=404, detail="Dataset not found")
    
    filtered = dataset.copy()
    if country:
        filtered = filtered[filtered['Country'] == country]
    if industry:
        filtered = filtered[filtered['Industry'] == industry]
    if year is not None:
        filtered = filtered[filtered['Year'] == year]

    if filtered.empty:
        return {"top_countries": {}, "top_industries": {}}

    # Top countries by different metrics
    top_countries = {
        "highest_adoption": filtered.loc[filtered['AI Adoption Rate (%)'].idxmax()].to_dict(),
        "highest_revenue": filtered.loc[filtered['Revenue Increase Due to AI (%)'].idxmax()].to_dict(),
        "highest_collaboration": filtered.loc[filtered['Human-AI Collaboration Rate (%)'].idxmax()].to_dict(),
        "highest_trust": filtered.loc[filtered['Consumer Trust in AI (%)'].idxmax()].to_dict()
    }
    
    # Top industries by different metrics
    industry_means = filtered.groupby('Industry').agg({
        'AI Adoption Rate (%)': 'mean',
        'Revenue Increase Due to AI (%)': 'mean',
        'Human-AI Collaboration Rate (%)': 'mean',
        'Consumer Trust in AI (%)': 'mean'
    })
    
    top_industries = {
        "highest_adoption": industry_means['AI Adoption Rate (%)'].idxmax(),
        "highest_revenue": industry_means['Revenue Increase Due to AI (%)'].idxmax(),
        "highest_collaboration": industry_means['Human-AI Collaboration Rate (%)'].idxmax(),
        "highest_trust": industry_means['Consumer Trust in AI (%)'].idxmax()
    }
    
    return {
        "top_countries": top_countries,
        "top_industries": top_industries
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

# Server-Sent Events endpoint for live updates
@app.get("/api/events")
async def sse_events(watch: Optional[str] = None):
    """Simple SSE stream. When watch=dataset, will emit 'dataset_updated' when CSV changes."""

    async def event_generator():
        global dataset, last_csv_mtime
        csv_path = get_csv_path()
        if csv_path:
            last_csv_mtime = get_file_mtime(csv_path)
        # Initial hello
        yield f"event: hello\ndata: online\n\n"
        while True:
            await asyncio.sleep(2)
            # keepalive
            yield f"event: keepalive\ndata: {datetime.now().isoformat()}\n\n"
            if watch == "dataset":
                csv_path = get_csv_path()
                if not csv_path:
                    continue
                current_mtime = get_file_mtime(csv_path)
                if current_mtime and last_csv_mtime and current_mtime > last_csv_mtime:
                    # Reload DB and dataset
                    dataset = init_database()
                    last_csv_mtime = current_mtime
                    yield "event: dataset_updated\ndata: reloaded\n\n"

    return StreamingResponse(event_generator(), media_type="text/event-stream")
