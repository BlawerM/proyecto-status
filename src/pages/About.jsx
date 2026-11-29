import { Box, Paper, Typography } from "@mui/material";

export default function About() {
    return (
        <Paper
            component="section"
            variant="outlined"
            aria-labelledby="about-title"
            sx={{
                maxWidth: 720,
                mx: "auto",
                px: { xs: 3, sm: 6, md: 8 },
                py: { xs: 5, sm: 7, md: 8 },
            }}
        >
            <Typography
                id="about-title"
                variant="h3"
                component="h1"
                sx={{
                    fontSize: { xs: "2rem", sm: "2.5rem", md: "2.75rem" },
                    fontWeight: 600,
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                    color: "text.primary",
                    mb: { xs: 3, sm: 4 },
                }}
            >
                El cambio comienza contigo.
            </Typography>

            <Typography
                sx={{
                    fontSize: { xs: "1rem", sm: "1.0625rem" },
                    lineHeight: 1.8,
                    color: "text.secondary",
                    maxWidth: "60ch",
                }}
            >
                Creemos que el verdadero progreso comienza con el dominio de uno mismo. A través de la
                constancia, la disciplina y pequeñas acciones diarias, buscamos ayudarte a transformar tus
                hábitos, superar tus límites y construir una mejor versión de ti.
            </Typography>

            <Box
                sx={{
                    mt: { xs: 5, sm: 6 },
                    pt: { xs: 3, sm: 4 },
                    borderTop: 1,
                    borderColor: "surface.border",
                }}
            >
                <Typography
                    component="p"
                    sx={{
                        color: "primary.main",
                        fontSize: { xs: "1.125rem", sm: "1.25rem" },
                        fontWeight: 500,
                        letterSpacing: "0.04em",
                    }}
                >
                    Mejora tus hábitos. Eleva tu posición.
                </Typography>
            </Box>
        </Paper>
    );
}
