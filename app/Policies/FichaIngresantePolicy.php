<?php

namespace App\Policies;

use App\Models\FichaIngresante;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class FichaIngresantePolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        return $user->is_admin;
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, FichaIngresante $fichaIngresante): bool
    {
        return $user->is_admin;
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->is_admin;
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, FichaIngresante $fichaIngresante): bool
    {
        return false;
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, FichaIngresante $fichaIngresante): bool
    {
        return $user->is_admin;
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, FichaIngresante $fichaIngresante): bool
    {
        return false;
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, FichaIngresante $fichaIngresante): bool
    {
        return false;
    }
}
