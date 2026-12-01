<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TaskController extends Controller
{
    public function dashboard(Request $request)
    {
        try {
            $tasks = $request->user()->tasks();

            $statistics = [
                'total_tasks' => $tasks->count(),
                'pending_tasks' => $tasks->where('status', 'pending')->count(),
                'in_progress_tasks' => $tasks->where('status', 'in_progress')->count(),
                'completed_tasks' => $tasks->where('status', 'completed')->count(),
                'high_priority_tasks' => $tasks->where('priority', 'high')->count(),
            ];

            return response()->json([
                'status' => true,
                'message' => 'Dashboard statistics fetched successfully.',
                'statistics' => $statistics
            ], 200);

        } catch (\Throwable $th) {
            report($th);

            return response()->json([
                'status' => false,
                'message' => "Something went wrong. Please try again."
            ], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'title' => 'required|string|max:255',
                'description' => 'nullable|string',
                'status' => 'sometimes|in:pending,in_progress,completed',
                'priority' => 'sometimes|in:low,medium,high',
                'due_date' => 'nullable|date',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'status' => false,
                    'message' => "Validation Error.",
                    'errors' => $validator->errors()
                ], 422);
            }

            $validated = $validator->validated();

            $task = $request->user()->tasks()->create($validated);

            return response()->json([
                'status' => true,
                'message' => 'Task created successfully.',
                'task' => $task
            ], 201);

        } catch (\Throwable $th) {
            report($th);

            return response()->json([
                'status' => false,
                'message' => "Something went wrong. Please try again."
            ], 500);
        }
    }

    public function index(Request $request)
    {
        try {
            $tasks = $request->user()->tasks()->latest()->get();

            return response()->json([
                'status' => true,
                'message' => 'Tasks fetched successfully.',
                'tasks' => $tasks
            ], 200);

        } catch (\Throwable $th) {
            report($th);

            return response()->json([
                'status' => false,
                'message' => "Something went wrong. Please try again."
            ], 500);
        }
    }

    public function show(Request $request, $id)
    {
        try {
            $task = $request->user()->tasks()->find($id);

            if (!$task) {
                return response()->json([
                    'status' => false,
                    'message' => 'Task not found.'
                ], 404);
            }

            return response()->json([
                'status' => true,
                'message' => 'Task fetched successfully.',
                'task' => $task
            ], 200);

        } catch (\Throwable $th) {
            report($th);

            return response()->json([
                'status' => false,
                'message' => "Something went wrong. Please try again."
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $task = $request->user()->tasks()->find($id);

            if (!$task) {
                return response()->json([
                    'status' => false,
                    'message' => 'Task not found.'
                ], 404);
            }

            $validator = Validator::make($request->all(), [
                'title' => 'sometimes|required|string|max:255',
                'description' => 'nullable|string',
                'status' => 'sometimes|in:pending,in_progress,completed',
                'priority' => 'sometimes|in:low,medium,high',
                'due_date' => 'nullable|date',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'status' => false,
                    'message' => "Validation Error.",
                    'errors' => $validator->errors()
                ], 422);
            }

            $validated = $validator->validated();

            $task->update($validated);

            return response()->json([
                'status' => true,
                'message' => 'Task updated successfully.',
                'task' => $task
            ], 200);

        } catch (\Throwable $th) {
            report($th);

            return response()->json([
                'status' => false,
                'message' => "Something went wrong. Please try again."
            ], 500);
        }
    }

    public function destroy(Request $request, $id)
    {
        try {
            $task = $request->user()->tasks()->find($id);

            if (!$task) {
                return response()->json([
                    'status' => false,
                    'message' => 'Task not found.'
                ], 404);
            }

            $task->delete();

            return response()->json([
                'status' => true,
                'message' => 'Task deleted successfully.'
            ], 200);

        } catch (\Throwable $th) {
            report($th);

            return response()->json([
                'status' => false,
                'message' => "Something went wrong. Please try again."
            ], 500);
        }
    }

    public function updateStatus(Request $request, $id)
    {
        try {
            $task = $request->user()->tasks()->find($id);

            if (!$task) {
                return response()->json([
                    'status' => false,
                    'message' => 'Task not found.'
                ], 404);
            }

            $validator = Validator::make($request->all(), [
                'status' => 'required|in:pending,in_progress,completed',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'status' => false,
                    'message' => "Validation Error.",
                    'errors' => $validator->errors()
                ], 422);
            }

            $validated = $validator->validated();

            $task->update($validated);

            return response()->json([
                'status' => true,
                'message' => 'Task status updated successfully.',
                'task' => $task
            ], 200);

        } catch (\Throwable $th) {
            report($th);

            return response()->json([
                'status' => false,
                'message' => "Something went wrong. Please try again."
            ], 500);
        }
    }
    
}