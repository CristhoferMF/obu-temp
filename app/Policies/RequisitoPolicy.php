<?php

namespace App\Policies;

use App\Models\Requisito;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class RequisitoPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return false;
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, Requisito $requisito): bool
    {
        return false;
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->hasRole('admin');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Requisito $requisito): bool
    {
        if (!$user->can('view', $requisito->solicitud)) {
            return false;
        }
        return $requisito->isEstadoObservado() || $requisito->isEstadoEspera();
    }


    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Requisito $requisito): bool
    {
        return false;
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, Requisito $requisito): bool
    {
        return false;
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, Requisito $requisito): bool
    {
        return false;
    }
}
