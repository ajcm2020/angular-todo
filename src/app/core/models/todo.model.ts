export interface Todo {
  id: number;
  title: string;
  done: boolean;
}

export interface CreateTodoDto {
  title: string;
}

export interface UpdateTodoDto {
  title?: string;
  done?: boolean;
}
