
import { Schema as _Schema, model } from 'mongoose';

const Schema = _Schema;

const ticketSchema = new Schema({
    userId: {
        type: _Schema.Types.ObjectId,
        ref: 'User',
    },
    invitedName: {
        type: String,
        default: null,
    },
    used: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default model("Ticket", ticketSchema);
