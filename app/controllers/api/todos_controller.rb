class Api::TodosController < ApplicationController
  protect_from_forgery with: :null_session

  def index
    render json: Todo.order(created_at: :desc)
  end

  def create
    todo = Todo.new(todo_params)

    if todo.save
      render json: todo, status: :created
    else
      render json: {
        errors: todo.errors.full_messages
      }, status: :unprocessable_entity
    end
  end

  def update
    todo = Todo.find(params[:id])

    if todo.update(todo_params)
      render json: todo
    else
      render json: {
        errors: todo.errors.full_messages
      }, status: :unprocessable_entity
    end
  end

  def destroy
    todo = Todo.find(params[:id])

    todo.destroy

    head :no_content
  end

  private

  def todo_params
    params.require(:todo).permit(:title, :completed)
  end
end
