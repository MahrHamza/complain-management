const session = require('express-session');
const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  sid: { type: String, required: true, unique: true },
  session: { type: mongoose.Schema.Types.Mixed, required: true },
  expiresAt: { type: Date, required: true, index: { expires: 0 } }
}, { versionKey: false, collection: 'sessions' });

const SessionDocument = mongoose.models.AppSession || mongoose.model('AppSession', sessionSchema);

class MongoSessionStore extends session.Store {
  get(sid, callback) {
    SessionDocument.findOne({ sid }).lean()
      .then(record => {
        if (!record || record.expiresAt <= new Date()) return callback(null, null);
        callback(null, record.session);
      })
      .catch(callback);
  }

  set(sid, sessionData, callback = () => {}) {
    const expiresAt = sessionData?.cookie?.expires
      ? new Date(sessionData.cookie.expires)
      : new Date(Date.now() + (sessionData?.cookie?.originalMaxAge || 86400000));

    SessionDocument.findOneAndUpdate(
      { sid },
      { $set: { session: sessionData, expiresAt } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).then(() => callback(null)).catch(callback);
  }

  destroy(sid, callback = () => {}) {
    SessionDocument.deleteOne({ sid }).then(() => callback(null)).catch(callback);
  }

  touch(sid, sessionData, callback = () => {}) {
    const expiresAt = sessionData?.cookie?.expires
      ? new Date(sessionData.cookie.expires)
      : new Date(Date.now() + (sessionData?.cookie?.originalMaxAge || 86400000));
    SessionDocument.updateOne({ sid }, { $set: { expiresAt } })
      .then(() => callback(null)).catch(callback);
  }
}

module.exports = MongoSessionStore;
