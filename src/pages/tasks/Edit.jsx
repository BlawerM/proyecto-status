import { useState } from "react";
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import { Alert, Box, Button, CircularProgress, Paper, Typography } from "@mui/material";

import TaskForm from "../../components/TaskForm";

export default function EditTask({ items, loading, onUpdate }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);
    const [apiError, setApiError] = useState(null);

    const task = items.find((item) => String(item.id || item._id) === String(id));

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!task) {
        return (
            <Alert
                severity="warning"
                action={
                    <Button color="inherit" size="small" component={RouterLink} to="/tasks">
                        Volver
                    </Button>
                }
            >
                No se encontró la actividad con id {id}.
            </Alert>
        );
    }

    async function handleUpdate(changes) {
        try {
            setSaving(true);
            setApiError(null);
            await onUpdate(String(task.id || task._id), changes);
            navigate("/tasks");
        } catch (err) {
            setApiError(err.message || "Error al actualizar la actividad");
        } finally {
            setSaving(false);
        }
    }

    return (
        <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, maxWidth: 560, mx: "auto" }}>
            <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
                Editar actividad
            </Typography>

            {apiError && <Alert severity="error" sx={{ mb: 2 }}>{apiError}</Alert>}

            {/* key: si cambia la actividad, TaskForm se reinicia con sus datos */}
            <TaskForm
                key={task.id || task._id}
                initialValues={{
                    title: task.title ?? "",
                    desc: task.desc ?? "",
                    incentive: task.incentive ?? 1,
                    status: task.status ?? "in process",
                }}
                onSubmit={handleUpdate}
                submitLabel="Guardar cambios"
                saving={saving}
                onCancel={() => navigate("/tasks")}
            />
        </Paper>
    );
}
