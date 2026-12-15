import pkg from 'express';
const { Application } = pkg;
import { TaskService } from "./service.js";

const service = new TaskService()

/**
 * 
 * @param {Application} app 
 */
export function setRoutes(app) {

    app.route("/task/:id")
        .get((req, res) => {
            const { id } = req.params;
            const data = service.findById(id);
            res.status(200).json(data)
            return;
        })

    app.route("/task")
        .post((req, res) => {
            const { task } = req.body;
            service.postTask(task);
            res.status(201).json({ result: "task inserida com sucesso" })
            return;
        })
        .get((req, res) => {
            const tasks = service.getTasks();
            res.status(200).json(tasks);
            return
        })
        .put((req, res) => {
            const { task } = req.body;
            service.update(task.id, task);
            res.status(200).json({ result: "task atualizada com sucesso" })
            return;
        })
        .delete((req, res) => {
            const { id } = req.body;
            const result = service.delete(id);
            res.status(200).json(result)
            return;
        })
}