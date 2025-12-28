

import React from "react";
import { resume } from "react-dom/server";
import app from './app';
import './app.css';

const root = resume.createRoot(document.getElementById('root'));

root.render(
    <React.StrictMode>
        <app />
    </React.StrictMode>
);