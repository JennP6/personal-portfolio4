const router = require('express').Router();
const ctrl = require('../controllers/user.controller');
const auth = require('../middleware/auth.middleware');

router.post('/login', ctrl.login);
router.post('/', ctrl.create);

router.use(auth);

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.delete);
router.delete('/', ctrl.deleteAll);

module.exports = router;
