import { Route, Routes } from "react-router-dom";

import Layout from "./components/Layout";
import { useCrud } from "./hooks/useCrud";

import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import TasksList from "./pages/tasks/List";
import CreateTask from "./pages/tasks/Create";
import EditTask from "./pages/tasks/Edit";

export default function App() {
    // URL relativa: en desarrollo el proxy de Vite la redirige al backend en el puerto 3000.
    const tasks = useCrud("/tasks");

    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home items={tasks.items} loading={tasks.loading} error={tasks.error} />} />
                <Route path="about" element={<About />} />

                <Route path="tasks">
                    <Route
                        index
                        element={
                            <TasksList
                                items={tasks.items}
                                loading={tasks.loading}
                                error={tasks.error}
                                onUpdate={tasks.update}
                                onDelete={tasks.remove}
                            />
                        }
                    />
                    <Route path="create" element={<CreateTask onCreate={tasks.create} />} />
                    <Route
                        path="edit/:id"
                        element={<EditTask items={tasks.items} loading={tasks.loading} onUpdate={tasks.update} />}
                    />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}
