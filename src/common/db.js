import { MongoClient, ServerApiVersion } from 'mongodb';

const uri = 'mongodb+srv://wroleader_db_user:sDjLn5iCRNzMH9hm@eva-u3-express.hdpoy8u.mongodb.net/?retryWrites=true&w=majority&appName=eva-u3-express';

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true
    }
});

export default client;