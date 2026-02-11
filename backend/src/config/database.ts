
const MONGO_URI = 'mongodb+srv://chohanm:CleanersForYou2126@cluster0.xpirlgz.mongodb.net/'

export const DB = {
  uri: MONGO_URI,
  options: {
    // mongoose options example
    useNewUrlParser: true,
    useUnifiedTopology: true,
    // keep other options here if needed
  } as Record<string, unknown>
}