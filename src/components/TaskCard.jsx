import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Card, CardActions, CardContent, Chip, IconButton, Tooltip, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";

import { STATUS, getStatus, statusPillSx } from "../constants/status";

const ACTION_HEIGHT = 34;

function iconActionSx(hoverColor) {
    return {
        width: ACTION_HEIGHT,
        height: ACTION_HEIGHT,
        borderRadius: 1,
        color: "neutral.main",
        transition: "color 150ms, background-color 150ms",
        "&:hover": { color: hoverColor, bgcolor: alpha(hoverColor, 0.12) },
    };
}

// Ambos estados comparten borde, alto y ancho mínimo para que la tarjeta no salte al completar.
function completeButtonSx(theme, isCompleted) {
    const { light, main, dark } = theme.palette.primary;
    const obsidian = theme.palette.background.default;
    const doneColor = STATUS.complete.color;

    const base = {
        mr: "auto",
        height: ACTION_HEIGHT,
        minWidth: 132,
        px: 1.5,
        border: "1px solid",
        borderRadius: 1,
        position: "relative",
        overflow: "hidden",
        transition: "transform 120ms ease, box-shadow 120ms ease, background-color 150ms ease",
        "&:focus-visible": { outline: `2px solid ${light}`, outlineOffset: 2 },
        "@media (prefers-reduced-motion: reduce)": { transition: "none" },
    };

    if (isCompleted) {
        return {
            ...base,
            color: doneColor,
            borderColor: doneColor,
            bgcolor: obsidian,
            boxShadow: `inset 0 2px 6px rgba(0, 0, 0, 0.7), inset 0 -1px 0 ${alpha(doneColor, 0.15)}`,
            "&:hover": { bgcolor: alpha(doneColor, 0.08) },
        };
    }

    const gradient = `linear-gradient(180deg, ${light} 0%, ${main} 55%, ${dark} 100%)`;
    const raised = `0 3px 0 ${dark}, 0 6px 12px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.45)`;
    const pressed = `0 1px 0 ${dark}, 0 2px 4px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)`;

    return {
        ...base,
        color: obsidian,
        borderColor: dark,
        background: gradient,
        boxShadow: raised,
        "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: "-75%",
            width: "50%",
            height: "100%",
            background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent)",
            transform: "skewX(-20deg)",
            pointerEvents: "none",
            transition: "left 600ms ease",
        },
        // MUI cambia el fondo en :hover; se repite el degradado para que no desaparezca.
        "&:hover": { background: gradient, boxShadow: raised },
        "&:hover::after": { left: "125%" },
        "&:active": { transform: "translateY(2px)", boxShadow: pressed },
        "&.Mui-disabled": { color: obsidian, borderColor: dark, opacity: 0.6 },
        "@media (prefers-reduced-motion: reduce)": {
            transition: "none",
            "&::after": { display: "none" },
        },
    };
}

export default function TaskCard({ task, updating, onToggleComplete, onDelete }) {
    const taskId = String(task.id || task._id);
    const isCompleted = task.status === "complete";
    const status = getStatus(task.status);

    return (
        <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, mb: 2 }}>
                    <Chip size="small" label={status.label} sx={statusPillSx(status.color)} />
                    <Typography sx={{ color: "primary.main", fontWeight: 700, whiteSpace: "nowrap" }}>
                        +{task.incentive} pts
                    </Typography>
                </Box>

                <Typography
                    variant="h6"
                    component="h2"
                    sx={{
                        textDecoration: isCompleted ? "line-through" : "none",
                        color: isCompleted ? "text.secondary" : "text.primary",
                        overflowWrap: "anywhere",
                    }}
                >
                    {task.title}
                </Typography>

                <Typography variant="overline" sx={{ display: "block", mt: 1.5, lineHeight: 2, color: "neutral.dark" }}>
                    Mi porqué
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", overflowWrap: "anywhere" }}>
                    {task.desc}
                </Typography>
            </CardContent>

            <CardActions disableSpacing sx={{ px: 2, py: 1.25, gap: 0.5, borderTop: 1, borderColor: "surface.border" }}>
                <Button
                    size="small"
                    disabled={updating}
                    aria-pressed={isCompleted}
                    aria-label={isCompleted ? `Marcar "${task.title}" como pendiente` : `Completar "${task.title}"`}
                    onClick={() => onToggleComplete(task)}
                    startIcon={isCompleted ? <CheckCircleIcon /> : <CheckCircleOutlineIcon />}
                    sx={(theme) => completeButtonSx(theme, isCompleted)}
                >
                    {isCompleted ? "Completada" : "Completar"}
                </Button>

                <Tooltip title="Editar">
                    <IconButton
                        component={RouterLink}
                        to={`/tasks/edit/${taskId}`}
                        aria-label={`Editar "${task.title}"`}
                        sx={(theme) => iconActionSx(theme.palette.primary.main)}
                    >
                        <EditOutlinedIcon fontSize="small" />
                    </IconButton>
                </Tooltip>

                <Tooltip title="Eliminar">
                    <IconButton
                        aria-label={`Eliminar "${task.title}"`}
                        onClick={() => onDelete(task)}
                        sx={(theme) => iconActionSx(theme.palette.error.main)}
                    >
                        <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                </Tooltip>
            </CardActions>
        </Card>
    );
}
