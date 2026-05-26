const TaskManager = require('../src/taskManager');

describe('TaskManager', () => {
  let manager;

  // El beforeEach reinicia el estado creando una instancia limpia antes de cada 'it'
  beforeEach(() => {
    manager = new TaskManager();
  });

  it('una tarea recién creada tiene completed: false por defecto', () => {
    const task = manager.addTask('Aprender Testing con Jest');
    expect(task.completed).toBe(false);
  });

  it('después de usar addTask, el total de tareas aumenta en 1', () => {
    expect(manager.getAll().length).toBe(0);
    manager.addTask('Primera tarea');
    expect(manager.getAll().length).toBe(1);
    manager.addTask('Segunda tarea');
    expect(manager.getAll().length).toBe(2);
  });

  it('completeTask cambia el estado completed a true sin afectar otras tareas', () => {
    const task1 = manager.addTask('Tarea 1');
    const task2 = manager.addTask('Tarea 2');

    manager.completeTask(task1.id);

    expect(task1.completed).toBe(true);
    expect(task2.completed).toBe(false); // Sigue intacta
  });

  it('removeTask disminuye el total de tareas en el manager', () => {
    const task = manager.addTask('Tarea para borrar');
    expect(manager.getAll().length).toBe(1);

    manager.removeTask(task.id);
    expect(manager.getAll().length).toBe(0);
  });

  it('getPending() devuelve solo tareas pendientes y no incluye completadas', () => {
    const task1 = manager.addTask('Pendiente 1');
    const task2 = manager.addTask('Completada 1');
    manager.completeTask(task2.id);

    const pending = manager.getPending();
    expect(pending.length).toBe(1);
    expect(pending[0].id).toBe(task1.id);
  });

  it('getCompleted() devuelve solo tareas completadas y no incluye pendientes', () => {
    const task1 = manager.addTask('Pendiente 1');
    const task2 = manager.addTask('Completada 1');
    manager.completeTask(task2.id);

    const completed = manager.getCompleted();
    expect(completed.length).toBe(1);
    expect(completed[0].id).toBe(task2.id);
  });

  it('los métodos completeTask y removeTask lanzan error si reciben un id inválido o inexistente', () => {
    expect(() => manager.completeTask(999)).toThrow(Error);
    expect(() => manager.removeTask(999)).toThrow(Error);
  });

  it('addTask lanza un error si el título está vacío o es puro espacio en blanco', () => {
    expect(() => manager.addTask('')).toThrow(Error);
    expect(() => manager.addTask('   ')).toThrow(Error);
  });
});