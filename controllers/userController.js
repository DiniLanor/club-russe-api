import User from '../models/User.js';
import Ticket from '../models/Ticket.js';


const createGuest = async (req, res) => {

    try {
        const {
            fullName
        } = req.body;


        const user = await User.find({ fullName });

        if (user.length !== 0) {
            return res.status(403).json({
                message: "Cet invité a déjà été ajouté."
            });
        }

        const code = codeGenerator(6);

        const newUser = await User.create({
            fullName,
            code,
        });

        await Ticket.create({
            userId: newUser._id
        });

        await getData(req, res);

    } catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }

};


const confirmInvitation = async (req, res) => {
    try {
        const {
            user
        } = req.params;


        const usr = await User.findById(user);

        usr.confirmInvitation = true;

        await usr.save();

        res.status(200).json({
            message: 'Invitation confirmee avec success',
        });

    } catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }
};

const guestConfirmation = async (req, res) => {
    try {
        const {
            user,
        } = req.params;

        const {
            name,
        } = req.body;

        const ticket = await Ticket.findOne({ userId: user });

        ticket.invitedName = name;
        ticket.used = true;

        await ticket.save();

        res.status(200).json({
            message: 'Invitation confirmee avec success',
        });

    } catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }
};


async function getData(req, res) {
    try {
        const users = await User.find();
        const tickets = await Ticket.find().populate('userId');

        res.status(200).json({
            users,
            tickets,
        });

    } catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }
};

const getUser = async (req, res) => {
    try {
        const { user } = req.params;
        const usr = await User.findById(user);
        const tik = await Ticket.findOne({ userId: usr._id });

        res.status(200).json({
            usr,
            tik
        });

    } catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }
};

export {
    createGuest,
    confirmInvitation,
    guestConfirmation,
    getData,
    getUser,
};



function codeGenerator(longueur = 6) {
    // Définir les caractères possibles (0-9, A-Z)
    const caracteres = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let code = '';

    // Boucle pour construire le code caractère par caractère
    for (let i = 0; i < longueur; i++) {
        // Générer un index aléatoire dans la longueur de la chaîne de caractères
        const randomIndex = Math.floor(Math.random() * caracteres.length);
        // Ajouter le caractère correspondant à l'index au code
        code += caracteres[randomIndex];
    }
    // Assurer que tout est en majuscules (même si notre 'caracteres' est déjà en majuscules, c'est une sécurité)
    return code.toUpperCase();
};