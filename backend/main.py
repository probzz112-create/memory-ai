from fastapi import FastAPI, HTTPException
from typing import List, Dict, Any
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Online Hustle Teacher")

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Seed Data
HUSTLES = [
    {
        "id": 1,
        "title": "Freelancing",
        "description": "Offer your skills like writing, coding, or design to clients globally.",
        "icon": "Briefcase",
        "lessons": [
            {"id": 101, "title": "Identifying Your Skill", "content": "Start by listing everything you are good at. Even 'soft skills' like organization count."},
            {"id": 102, "title": "Setting Up Your Profile", "content": "Platforms like Upwork or Fiverr are great starting points. Focus on a professional photo and clear bio."},
            {"id": 103, "title": "Getting Your First Client", "content": "Apply to smaller jobs first to build your rating and portfolio."}
        ]
    },
    {
        "id": 2,
        "title": "Dropshipping",
        "description": "Sell products online without holding any inventory.",
        "icon": "ShoppingBag",
        "lessons": [
            {"id": 201, "title": "Finding a Niche", "content": "Look for trending products with high demand but low competition."},
            {"id": 202, "title": "Setting Up Shopify", "content": "Create a clean, trustworthy store front. Use apps to import products easily."},
            {"id": 203, "title": "Running Ads", "content": "Master Facebook or TikTok ads to drive traffic to your store."}
        ]
    },
    {
        "id": 3,
        "title": "Content Creation",
        "description": "Build an audience on YouTube, TikTok, or a Blog and monetize it.",
        "icon": "Video",
        "lessons": [
            {"id": 301, "title": "Choosing Your Platform", "content": "Pick a platform that suits your style. Video for YouTube/TikTok, Writing for Blogs."},
            {"id": 302, "title": "Consistency is Key", "content": "Algorithm favors regular uploads. Aim for at least 2-3 times a week."},
            {"id": 303, "title": "Monetization Strategies", "content": "Ads are just one way. Think about sponsorships, affiliate marketing, and digital products."}
        ]
    }
]

@app.get("/")
def read_root():
    return {"message": "Welcome to the Online Hustle Teacher API"}

@app.get("/hustles", response_model=List[Dict[str, Any]])
def get_hustles():
    return HUSTLES

@app.get("/hustles/{hustle_id}", response_model=Dict[str, Any])
def get_hustle(hustle_id: int):
    hustle = next((h for h in HUSTLES if h["id"] == hustle_id), None)
    if hustle is None:
        raise HTTPException(status_code=404, detail="Hustle not found")
    return hustle

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
