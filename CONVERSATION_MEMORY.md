# Conversation Memory Feature

## 🧠 What's New?

The app now **remembers your conversation** across multiple queries! You can have a natural back-and-forth conversation without repeating context.

## ✨ Features

### Automatic Context Retention
- **Session Tracking**: Each user gets a unique session ID stored in browser localStorage
- **Conversation History**: All messages (yours and AI's) are saved to MongoDB
- **Context-Aware Responses**: AI remembers what you said earlier in the conversation

### Example Usage

**Before (No Memory):**
```
You: "I am in computer engineering"
AI: [Gives general advice]

You: "Tell me jobs in my domain"
AI: ❌ "What domain? I don't know what you're studying"
```

**After (With Memory):**
```
You: "I am in computer engineering"
AI: [Gives advice about computer engineering]
Session ID: abc123... ✅ Saved

You: "Tell me jobs in my domain"
AI: ✅ "Based on your computer engineering background, here are jobs..."
[AI remembers you said computer engineering!]
```

## 🔧 How It Works

### Backend (Python)

1. **Session Management** (`api/schemas.py`)
   - `QueryRequest` now accepts optional `session_id`
   - `CareerAnalysisResponse` returns the `session_id`

2. **Conversation Storage** (`utils/database.py`)
   - New collection: `conversation_history`
   - Stores all user messages and AI responses
   - Indexed by `session_id` and `timestamp`

3. **Context Retrieval** (`api/routes/chat.py`)
   - Retrieves last 10 messages from session
   - Passes conversation history to AI

4. **AI Integration** (`utils/groq_handler.py`)
   - `get_groq_response()` now accepts `conversation_history`
   - Includes previous messages in AI prompt

### Frontend (TypeScript)

1. **Session Persistence** (`apiService.ts`)
   - Stores `session_id` in `localStorage`
   - Automatically sends session ID with each request
   - Receives updated session ID from responses

2. **New Conversation Button** (`NewConversationButton.tsx`)
   - Clears session from localStorage
   - Starts fresh conversation

## 📊 New API Endpoints

### Conversation Management

**Get Conversation History:**
```http
GET /history/conversation/{session_id}
```
Returns all messages for a specific session.

**Clear Conversation:**
```http
DELETE /history/conversation/{session_id}
```
Clears conversation history for a session (start fresh).

**List Active Sessions:**
```http
GET /history/sessions?limit=20
```
Get list of recent active sessions.

## 🎯 Usage Instructions

### For Users

1. **Start Chatting**: Just use the app normally - sessions are automatic!

2. **Continue Conversation**: 
   - Your session persists across page refreshes
   - The AI remembers previous context

3. **Start Fresh**: 
   - Click "New Conversation" button (if added to UI)
   - Or clear browser localStorage manually

### For Developers

**Frontend Integration:**
```typescript
import { analyzeCareerQuery, clearSession } from './services/apiService';

// Normal query - automatically includes session
const response = await analyzeCareerQuery("Tell me jobs in my domain");

// Start new conversation
clearSession();
```

**Backend Testing:**
```bash
# Test with session continuation
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"query": "I am in computer engineering", "session_id": null}'

# Response includes session_id: "abc-123-def-456"

# Next query with same session
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"query": "Tell me jobs in my domain", "session_id": "abc-123-def-456"}'
```

## 🗄️ Database Schema

### Collection: `conversation_history`

```javascript
{
  "_id": ObjectId("..."),
  "session_id": "abc-123-def-456",
  "role": "user" | "assistant",
  "content": "Message text",
  "timestamp": ISODate("2025-10-15T...")
}
```

**Indexes:**
- `session_id` (for fast session lookup)
- `timestamp` (for chronological ordering)
- Compound: `session_id + timestamp` (optimized queries)

## ⚙️ Configuration

### Memory Limits

**Current Settings:**
- **History Limit**: Last 10 messages per session
- **Token Limit**: 1000 max tokens per AI response
- **Storage**: Unlimited (MongoDB)

**To Change:**
Edit `api/routes/chat.py`:
```python
# Change from 10 to desired number
cursor = history_collection.find(...).limit(10)
```

### Session Expiration

Currently, sessions never expire. To add expiration:

1. Add TTL index in `utils/database.py`:
```python
await mongodb_database.conversation_history.create_index(
    "timestamp", 
    expireAfterSeconds=86400  # 24 hours
)
```

## 🧪 Testing

### Test Conversation Memory

1. Start backend: `start_backend.bat`
2. Start frontend: `start_frontend.bat`
3. Test sequence:
   ```
   Query 1: "I am studying computer engineering"
   Query 2: "What jobs are available in my field?"
   Query 3: "What about remote opportunities?"
   ```

Expected: Each response builds on previous context.

### Test Session Management

```bash
# Get conversation
curl http://localhost:8000/history/conversation/YOUR_SESSION_ID

# Clear conversation
curl -X DELETE http://localhost:8000/history/conversation/YOUR_SESSION_ID

# List active sessions
curl http://localhost:8000/history/sessions
```

## 🎨 UI Integration (Optional)

To add the "New Conversation" button to the navbar:

**Edit `Frontend/src/components/NavBar.tsx`:**
```tsx
import { NewConversationButton } from './NewConversationButton';

// Inside the NavBar component, add:
<NewConversationButton />
```

## 🚀 Benefits

✅ **Natural Conversations**: Chat like you would with a real career counselor  
✅ **Context Awareness**: No need to repeat yourself  
✅ **Session Persistence**: Conversations survive page refreshes  
✅ **Privacy**: Each session is isolated  
✅ **Scalable**: MongoDB handles unlimited sessions  

## 🔒 Privacy & Security

- **Session Isolation**: Users can't access other sessions
- **No User Authentication**: Sessions are anonymous
- **Data Retention**: Conversations stored indefinitely (add expiration if needed)
- **Local Storage**: Session ID stored in browser only

## 📝 Future Enhancements

Potential improvements:

1. **User Accounts**: Link sessions to authenticated users
2. **Session Naming**: Let users name conversations
3. **Export Conversations**: Download chat history
4. **Conversation Search**: Search across all conversations
5. **Smart Summaries**: Summarize long conversations
6. **Multi-tab Sync**: Sync sessions across browser tabs

## 🐛 Troubleshooting

**Problem: AI doesn't remember context**
- Check MongoDB is running
- Verify session_id in browser localStorage
- Check backend logs for "Retrieved X messages from conversation history"

**Problem: Session keeps resetting**
- Check localStorage isn't being cleared
- Verify browser allows localStorage
- Check for localStorage.clear() calls

**Problem: Too much context in responses**
- Reduce history limit in `chat.py`
- Clear old sessions periodically

## 📚 Files Modified

### Backend
- `api/schemas.py` - Added session_id fields
- `api/routes/chat.py` - Session & history management
- `api/routes/history.py` - Conversation endpoints
- `utils/database.py` - Added conversation_history collection
- `utils/groq_handler.py` - Accept conversation history
- `utils/process.py` - Pass history to AI

### Frontend
- `src/services/apiService.ts` - Session localStorage management
- `src/components/NewConversationButton.tsx` - New conversation UI

---

**Now your app has memory! 🧠✨**
