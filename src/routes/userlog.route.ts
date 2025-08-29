import { Router } from 'express';
import { sendOtp, verifyOtpController } from '../controllers/userlog.controller';

const router = Router();

router.post("/sendotp", sendOtp);
router.post('/verifyotp', verifyOtpController);

export default router;
