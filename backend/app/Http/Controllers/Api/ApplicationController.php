<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Application\StoreApplicationRequest;
use App\Http\Requests\Application\UpdateApplicationRequest;
use App\Http\Resources\ApplicationResource;
use App\Models\Application;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Gate;

class ApplicationController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = $request->user()->applications();

        if ($request->filled('statut') && in_array($request->string('statut')->toString(), Application::STATUSES, true)) {
            $query->where('statut', $request->string('statut')->toString());
        }

        if ($request->filled('type') && in_array($request->string('type')->toString(), Application::TYPES, true)) {
            $query->where('type', $request->string('type')->toString());
        }

        if ($request->filled('search')) {
            $term = trim($request->string('search')->toString());
            if ($term !== '') {
                $escapedTerm = str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $term);
                $pattern = "%{$escapedTerm}%";

                $query->where(function ($subQuery) use ($pattern) {
                    $subQuery
                        ->where('entreprise', 'like', $pattern)
                        ->orWhere('poste', 'like', $pattern)
                        ->orWhere('notes', 'like', $pattern);
                });
            }
        }

        $applications = $query
            ->orderByDesc('date_envoi')
            ->orderByDesc('id')
            ->get();

        return ApplicationResource::collection($applications);
    }

    public function store(StoreApplicationRequest $request): JsonResponse
    {
        $application = $request->user()->applications()->create($request->validated());

        return (new ApplicationResource($application))
            ->response()
            ->setStatusCode(201);
    }

    public function show(Application $application): ApplicationResource
    {
        Gate::authorize('view', $application);

        return new ApplicationResource($application);
    }

    public function update(UpdateApplicationRequest $request, Application $application): ApplicationResource
    {
        Gate::authorize('update', $application);

        $application->update($request->validated());

        return new ApplicationResource($application->fresh());
    }

    public function destroy(Application $application): Response
    {
        Gate::authorize('delete', $application);

        $application->delete();

        return response()->noContent();
    }
}
