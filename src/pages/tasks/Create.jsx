import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Paper, Typography } from "@mui/material";

import TaskForm from "../../components/TaskForm";

export default function CreateTask({ onCreate }) {
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);
    const [apiError, setApiError] = useState(null);

    async function handleCreate(task) {
        try {
            setSaving(true);
            setApiError(null);
            await onCreate(task);
            navigate("/tasks");
        } catch (e) {
            setApiError(e.message || "No se pudo guardar la actividad");
        } finally {
            setSaving(false);
        }
    }

    return (
        <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, maxWidth: 560, mx: "auto" }}>
            <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
                Nueva actividad
            </Typography>

            {apiError && <Alert severity="error" sx={{ mb: 2 }}>{apiError}</Alert>}

            <TaskForm
                onSubmit={handleCreate}
                submitLabel="Guardar"
                saving={saving}
                onCancel={() => navigate("/tasks")}
            />
        </Paper>
    );
}
