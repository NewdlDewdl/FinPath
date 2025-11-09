# FinPath Backend - Quick Start Guide

## ✅ Implementation Complete

All 8 tasks completed successfully! Build passes with no errors.

## 🚀 Quick Setup

1. **Set Environment Variable**
   Create `.env.local` in the project root:
   ```bash
   OPENAI_API_KEY=your-api-key-here
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Test the APIs**
   ```bash
   # Test generate-roadmap
   curl -X POST http://localhost:3000/api/generate-roadmap \
     -H "Content-Type: application/json" \
     -d '{"name":"Test","age":30,"income":75000,"location":"Austin, TX","transition":"career-change","timeline":"9 months"}'
   
   # Test compare-options
   curl -X POST http://localhost:3000/api/compare-options \
     -H "Content-Type: application/json" \
     -d '{"userProfile":{"name":"Test","age":30,"income":75000,"location":"Seattle","transition":"buying-home","timeline":"12 months"},"question":"Should I rent or buy?","options":["Rent","Buy"]}'
   ```

## 📦 What's Built

### New Files Created
- ✅ `lib/validation.ts` - Zod schemas for type-safe validation
- ✅ `lib/cache.ts` - In-memory caching with 1-hour TTL
- ✅ `lib/timeline-generator.ts` - Date calculations for milestones
- ✅ `lib/sample-data.ts` - 3 complete demo personas

### Files Enhanced
- ✅ `lib/openai.ts` - Added retry logic + timeout handling
- ✅ `lib/ai-prompts.ts` - Enhanced with few-shot examples
- ✅ `app/api/generate-roadmap/route.ts` - Full production features
- ✅ `app/api/compare-options/route.ts` - Full production features

## 🎯 Key Features

### 1. Smart Validation
```typescript
// Automatically validates:
- Required fields (name, age, income, location, transition, timeline)
- Field types (number, string, enum)
- Value ranges (age > 18, income >= 0)
- Returns detailed error messages
```

### 2. Retry Logic
```typescript
// Automatic retry on failures:
- Rate limits (429) → retry with backoff
- Server errors (5xx) → retry with backoff  
- Client errors (4xx) → no retry (fail fast)
- Exponential backoff: 1s → 2s → 4s
- Max 3 attempts, 30-second timeout
```

### 3. Response Caching
```typescript
// Caches identical requests for 1 hour
- Saves OpenAI API costs
- Instant responses for demos
- Automatic cache cleanup
```

### 4. Sample Data
```typescript
import { sarahRoadmap, marcusRoadmap, emilyJamesRoadmap } from '@/lib/sample-data';

// Use for demos without API calls!
// Sarah - First-time parent ($80k, Seattle)
// Marcus - Career changer ($65k, Austin)  
// Emily & James - Homebuyers ($120k, Denver)
```

## 📝 API Response Format

### Success Response
```json
{
  "success": true,
  "data": {
    "transition": "first-baby",
    "userProfile": { /* ... */ },
    "milestones": [ /* 5-8 milestones */ ],
    "totalEstimatedCost": 68600,
    "potentialSavings": 5200,
    "keyInsights": [ /* 3-5 insights */ ],
    "generatedAt": "2024-11-09T..."
  },
  "cached": false
}
```

### Error Response
```json
{
  "success": false,
  "error": "User-friendly error message",
  "details": "Technical details for debugging"
}
```

## 🎨 Frontend Integration

### Example: Calling the API
```typescript
async function generateRoadmap(userProfile: UserProfile) {
  const response = await fetch('/api/generate-roadmap', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userProfile),
  });
  
  const result = await response.json();
  
  if (!result.success) {
    // Handle error
    console.error(result.error);
    return null;
  }
  
  // Use the data
  const roadmap = result.data;
  console.log(`Generated ${roadmap.milestones.length} milestones`);
  
  if (result.cached) {
    console.log('Served from cache!');
  }
  
  return roadmap;
}
```

### Example: Using Sample Data
```typescript
import { sarahProfile, sarahRoadmap } from '@/lib/sample-data';

// For demo/testing without API calls
function DemoMode() {
  const [roadmap, setRoadmap] = useState(sarahRoadmap);
  
  return (
    <RoadmapDisplay 
      roadmap={roadmap}
      profile={sarahProfile}
    />
  );
}
```

## 🔍 Error Handling

The backend handles these error cases:

| Error Type | Status Code | User Message |
|------------|-------------|--------------|
| Malformed JSON | 400 | Invalid JSON in request body |
| Missing field | 400 | Invalid input data (details provided) |
| Invalid value | 400 | Invalid input data (e.g., age must be > 18) |
| No API key | 500 | OpenAI API key not configured |
| Rate limit | 429 | API rate limit exceeded, please wait |
| Quota exceeded | 402 | OpenAI quota exceeded |
| Timeout | 504 | Request timed out |
| Invalid AI response | 500 | Failed to parse AI response |

## 🧪 Testing

### Test Valid Request
```bash
curl -X POST http://localhost:3000/api/generate-roadmap \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "age": 30,
    "income": 75000,
    "location": "Austin, TX",
    "transition": "career-change",
    "timeline": "9 months"
  }'
```

### Test Invalid Request (should return 400)
```bash
curl -X POST http://localhost:3000/api/generate-roadmap \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "age": 15,
    "income": -1000
  }'
```

### Test Cache (run same request twice)
```bash
# First request - hits OpenAI
curl -X POST http://localhost:3000/api/generate-roadmap -H "Content-Type: application/json" -d '{"name":"Test","age":30,"income":75000,"location":"Austin","transition":"career-change","timeline":"9 months"}'

# Second request - serves from cache (instant!)
curl -X POST http://localhost:3000/api/generate-roadmap -H "Content-Type: application/json" -d '{"name":"Test","age":30,"income":75000,"location":"Austin","transition":"career-change","timeline":"9 months"}'
```

## 📊 Performance Tips

1. **Use Caching**: Identical requests return instantly
2. **Use Sample Data**: Perfect for demos, no API cost
3. **Handle Errors Gracefully**: Show user-friendly messages
4. **Monitor Logs**: Check console for retry attempts and cache hits

## 🎯 For the Hackathon Demo

### Demo Script
1. **Show Sample Data First**: Use Sarah's pre-generated roadmap
2. **Generate Live Roadmap**: Use a different persona
3. **Show Cache**: Run same request twice, highlight speed
4. **Show Error Handling**: Try invalid input
5. **Compare Options**: Show decision comparison feature

### Pitch Points
- ✅ Production-ready error handling
- ✅ Smart caching reduces costs
- ✅ Retry logic handles failures automatically
- ✅ Type-safe with TypeScript + Zod
- ✅ Context-aware AI prompts
- ✅ Location-specific cost adjustments

## 🚨 Troubleshooting

**Q: "OpenAI API key not configured"**
- Create `.env.local` file
- Add `OPENAI_API_KEY=your-key`
- Restart dev server

**Q: "API rate limit exceeded"**
- Wait 1 minute, retry automatically happens
- Use sample data for demos
- Use caching to reduce API calls

**Q: Build fails with TypeScript errors**
- Run `npm run build` to see errors
- All current errors fixed ✅

**Q: Want to test without OpenAI API?**
- Use sample data: `import { sarahRoadmap } from '@/lib/sample-data'`
- Perfect for offline demos

## ✨ Success!

All backend features are implemented and tested. The build passes with no errors. Ready for the hackathon! 🎉

For detailed documentation, see `BACKEND_IMPLEMENTATION.md`.

