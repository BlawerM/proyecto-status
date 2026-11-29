import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
    Fab,
    Grid,
    Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import TaskCard from "../../components/TaskCard";

const FAB_SIZE = 56;
const FAB_OFFSET = 24;

export default function TaskList({ items, loading, error, onUpdate, onDelete }) {
    const [taskToDelete, setTaskToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [updatingId, setUpdatingId] = useState(null);

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                <CircularProgress />
            </Box>
        );
    }
    if (error) {
        return <Alert severity="error">Las actividades no pudieron cargarse: {error}</Alert>;
    }

    async function handleToggleComplete(task) {
        const taskId = String(task.id || task._id);
        const nextStatus = task.status === "complete" ? "in process" : "complete";

        try {
            setUpdatingId(taskId);
            await onUpdate(taskId, { status: nextStatus });
        } catch {
            // useCrud ya guarda el error en `error`; aquí solo se libera el botón.
        } finally {
            setUpdatingId(null);
        }
    }

    async function handleConfirmDelete() {
        if (!taskToDelete) return;
        try {
            setDeleting(true);
            await onDelete(String(taskToDelete.id || taskToDelete._id));
            setTaskToDelete(null);
        } catch {
            setTaskToDelete(null);
        } finally {
            setDeleting(false);
        }
    }

    return (
        // El Fab es fijo: se reserva su alto más un margen para que no tape la última fila.
        <Box sx={{ pb: `${FAB_SIZE + FAB_OFFSET * 2}px` }}>
            <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
                Actividades
            </Typography>

            {items.length === 0 ? (
                <Alert severity="info">Todavía no tienes actividades. Crea la primera con el botón +.</Alert>
            ) : (
                <Grid container spacing={2}>
                    {items.map((task) => {
                        const taskId = String(task.id || task._id);
                        return (
                            <Grid key={taskId} size={{ xs: 12, sm: 6, md: 4 }}>
                                <TaskCard
                                    task={task}
                                    updating={updatingId === taskId}
                                    onToggleComplete={handleToggleComplete}
                                    onDelete={setTaskToDelete}
                                />
                            </Grid>
                        );
                    })}
                </Grid>
            )}

            <Fab
                color="primary"
                aria-label="Nueva actividad"
                component={RouterLink}
                to="/tasks/create"
                sx={{ position: "fixed", right: FAB_OFFSET, bottom: FAB_OFFSET }}
            >
                <AddIcon />
            </Fab>

            <Dialog open={Boolean(taskToDelete)} onClose={() => !deleting && setTaskToDelete(null)}>
                <DialogTitle>¿Eliminar actividad?</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Vas a eliminar "{taskToDelete?.title}". Esta acción no se puede deshacer.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setTaskToDelete(null)} disabled={deleting} sx={{ color: "neutral.main" }}>
                        Cancelar
                    </Button>
                    <Button color="error" variant="contained" disabled={deleting} onClick={handleConfirmDelete}>
                        {deleting ? "Eliminando…" : "Eliminar"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
