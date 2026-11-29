import { Link as RouterLink } from "react-router-dom";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Grid,
    LinearProgress,
    Stack,
    Typography,
} from "@mui/material";

import { STATUS_OPTIONS, statusPillSx } from "../constants/status";

const LEVELS = [
    { name: "Bronce", min: 0 },
    { name: "Plata", min: 50 },
    { name: "Oro", min: 150 },
    { name: "Platino", min: 300 },
];

function getLevel(points) {
    let index = 0;
    LEVELS.forEach((level, i) => {
        if (points >= level.min) index = i;
    });
    return { current: LEVELS[index], next: LEVELS[index + 1] };
}

function Stat({ label, value }) {
    return (
        <Box>
            <Typography variant="overline" sx={{ color: "neutral.dark", lineHeight: 2 }}>
                {label}
            </Typography>
            <Typography variant="h4" component="p">
                {value}
            </Typography>
        </Box>
    );
}

export default function Home({ items, loading, error }) {
    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                <CircularProgress />
            </Box>
        );
    }
    if (error) {
        return <Alert severity="error">No se pudo cargar tu progreso: {error}</Alert>;
    }

    const total = items.length;
    const completed = items.filter((task) => task.status === "complete");
    const percent = total === 0 ? 0 : Math.round((completed.length / total) * 100);
    const points = completed.reduce((sum, task) => sum + (Number(task.incentive) || 0), 0);

    const { current, next } = getLevel(points);
    const levelProgress = next ? ((points - current.min) / (next.min - current.min)) * 100 : 100;

    return (
        <Stack spacing={3}>
            <Typography variant="h4" component="h1">
                Tu progreso
            </Typography>

            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Card sx={{ height: "100%" }}>
                        <CardContent sx={{ display: "flex", alignItems: "center", gap: 3, flexWrap: "wrap" }}>
                            {/* Dos círculos superpuestos: MUI no dibuja la pista del progreso circular */}
                            <Box sx={{ position: "relative", display: "inline-flex" }}>
                                <CircularProgress
                                    variant="determinate"
                                    value={100}
                                    size={128}
                                    thickness={3}
                                    sx={{ color: "surface.border" }}
                                    aria-hidden
                                />
                                <CircularProgress
                                    variant="determinate"
                                    value={percent}
                                    size={128}
                                    thickness={3}
                                    aria-label="Porcentaje de actividades completadas"
                                    sx={{
                                        color: "primary.main",
                                        position: "absolute",
                                        left: 0,
                                        "& .MuiCircularProgress-circle": { strokeLinecap: "round" },
                                    }}
                                />
                                <Box
                                    sx={{
                                        position: "absolute",
                                        inset: 0,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <Typography variant="h5" component="span" sx={{ fontWeight: 600 }}>
                                        {percent}%
                                    </Typography>
                                </Box>
                            </Box>

                            <Stack spacing={1}>
                                <Stat label="Actividades" value={total} />
                                <Stat label="Completadas" value={completed.length} />
                            </Stack>

                            <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap", width: "100%" }}>
                                {STATUS_OPTIONS.map((opt) => (
                                    <Chip
                                        key={opt.value}
                                        size="small"
                                        label={`${opt.label} · ${items.filter((task) => task.status === opt.value).length}`}
                                        sx={statusPillSx(opt.color)}
                                    />
                                ))}
                            </Stack>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Card sx={{ height: "100%" }}>
                        <CardContent>
                            <Typography variant="overline" sx={{ color: "neutral.dark", lineHeight: 2 }}>
                                Nivel
                            </Typography>
                            <Typography variant="h4" component="p" sx={{ color: "secondary.main", mb: 1 }}>
                                {current.name}
                            </Typography>
                            <Typography sx={{ color: "primary.main", fontWeight: 700, mb: 2 }}>
                                {points} pts ganados
                            </Typography>

                            <LinearProgress
                                variant="determinate"
                                value={levelProgress}
                                aria-label="Progreso hacia el siguiente nivel"
                                sx={(theme) => ({
                                    height: 8,
                                    borderRadius: 4,
                                    bgcolor: theme.palette.surface.border,
                                    "& .MuiLinearProgress-bar": {
                                        borderRadius: 4,
                                        background: `linear-gradient(90deg, ${theme.palette.secondary.main}, ${theme.palette.primary.light})`,
                                    },
                                })}
                            />
                            <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
                                {next ? `Faltan ${next.min - points} pts para ${next.name}` : "Nivel máximo alcanzado"}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Box>
                <Button variant="contained" size="large" component={RouterLink} to="/tasks">
                    Ver actividades
                </Button>
            </Box>
        </Stack>
    );
}
