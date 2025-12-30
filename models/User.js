
import { Schema as _Schema, model } from 'mongoose';

const Schema = _Schema;

const userSchema = new Schema({
    fullName: {
        type: String,
        required: true
    },
    code: {
        type: String,
        required: true,
    },

    confirmInvitation: {
        type: Boolean,
        default: false,
    },

    created_at: {
        type: Date,
        default: Date.now
    }
});



const User = model('User', userSchema);
export default User;
