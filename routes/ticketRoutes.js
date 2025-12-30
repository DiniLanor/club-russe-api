
import { Router } from 'express';
import {
    createGuest,
    confirmInvitation,
    guestConfirmation,
    getData,
    getUser
} from '../controllers/userController.js';

const router = Router();

router.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "*");
    res.header("Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    next();
});

router.post('/', createGuest);
router.put('/:user/', confirmInvitation);
router.put('/:user/guest', guestConfirmation);
router.get('/data', getData);

router.get('/:user', getUser);


export default router;
