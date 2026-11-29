import { useState } from "react";
import { Button, Chip, MenuItem, Stack, TextField } from "@mui/material";

import { STATUS_OPTIONS, getStatus, statusPillSx } from "../constants/status";

const EMPTY_TASK = { title: "", desc: "", incentive: 1, status: "in process" };

export default function TaskForm({ initialValues, onSubmit, submitLabel, saving, onCancel }) {
    const [values, setValues] = useState({ ...EMPTY_TASK, ...initialValues });
    const [errors, setErrors] = useState({ title: false, desc: false, incentive: false });

    function handleChange(field) {
        return (e) => {
            setValues((prev) => ({ ...prev, [field]: e.target.value }));
            setErrors((prev) => ({ ...prev, [field]: false }));
        };
    }

    function handleSubmit(e) {
        e.preventDefault();

        const numericIncentive = Number(values.incentive);
        const newErrors = {
            title: !values.title.trim(),
            desc: !values.desc.trim(),
            incentive: Number.isNaN(numericIncentive) || numericIncentive < 1,
        };

        setErrors(newErrors);
        if (newErrors.title || newErrors.desc || newErrors.incentive) return;

        onSubmit({
            title: values.title.trim(),
            desc: values.desc.trim(),
            incentive: numericIncentive,
            status: values.status,
        });
    }

    return (
        <Stack component="form" spacing={2} onSubmit={handleSubmit} noValidate>
            <TextField
                label="Actividad"
                value={values.title}
                error={errors.title}
                helperText={errors.title ? "Escribe la actividad" : " "}
                onChange={handleChange("title")}
            />

            <TextField
                label="Mi porqué"
                value={values.desc}
                multiline
                minRows={3}
                error={errors.desc}
                helperText={errors.desc ? "Escribe por qué quieres construir este hábito" : " "}
                onChange={handleChange("desc")}
            />

            <TextField
                label="Puntos"
                type="number"
                value={values.incentive}
                slotProps={{ htmlInput: { min: 1, step: 1, inputMode: "numeric" } }}
                error={errors.incentive}
                helperText={errors.incentive ? "Los puntos deben ser un número mayor o igual a 1" : " "}
                onChange={handleChange("incentive")}
            />

            <TextField
                select
                label="Estado"
                value={values.status}
                onChange={handleChange("status")}
                slotProps={{
                    select: {
                        renderValue: (value) => {
                            const status = getStatus(value);
                            return <Chip size="small" label={status.label} sx={statusPillSx(status.color)} />;
                        },
                    },
                }}
            >
                {STATUS_OPTIONS.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                        <Chip size="small" label={opt.label} sx={{ ...statusPillSx(opt.color), cursor: "pointer" }} />
                    </MenuItem>
                ))}
            </TextField>

            <Stack direction="row" spacing={1} sx={{ pt: 1 }}>
                <Button type="submit" variant="contained" disabled={saving}>
                    {saving ? "Guardando…" : submitLabel}
                </Button>
                <Button onClick={onCancel} disabled={saving} sx={{ color: "neutral.main" }}>
                    Cancelar
                </Button>
            </Stack>
        </Stack>
    );
}
