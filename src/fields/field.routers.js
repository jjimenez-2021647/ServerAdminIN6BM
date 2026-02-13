import { Router } from "express";
import { createdField, getFields } from "./field.controller.js";
import { uploadFieldImage } from "../../middlewares/file-uploader.js";
import { cleanUploaderFileOnFinish } from "../../middlewares/delete-file-on-error.js";
import { validateCreateField } from "../../middlewares/field-validators.js";

const router = Router();

router.post(
    '/create',
    uploadFieldImage.single('image'),
    cleanUploaderFileOnFinish,
    validateCreateField,
    createdField
)

router.get(
    '/',
    getFields
)

export default router;