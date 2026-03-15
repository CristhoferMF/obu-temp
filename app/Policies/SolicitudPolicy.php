<?php

namespace App\Policies;

use App\Models\Solicitud;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class SolicitudPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->is_admin;
    }

    public function viewChart(User $user): bool
    {
        return $user->is_admin;
    }

    public function viewAnyOwn(User $user): bool
    {
        return $user->hasRole('alumno');
    }

    public function view(User $user, Solicitud $solicitud): bool
    {
        if ($user->is_admin)
            return true;

        return $user->hasRole('alumno') && $solicitud->nummat === $user->num_mat;
    }

    public function viewAdmin(User $user, Solicitud $solicitud): bool
    {
        return $user->is_admin;
    }

    public function create(User $user): bool
    {
        return $user->is_admin || $user->hasRole('alumno');
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Solicitud $solicitud): bool
    {
        $onlyAt = [
            Solicitud::ESTADO_OBSERVADO,
            Solicitud::ESTADO_ESPERA,
        ];

        if (false === in_array($solicitud->estado, $onlyAt))
            return false;

        return $this->view($user, $solicitud);
    }

    public function updateEstado(User $user, Solicitud $solicitud): bool
    {
        if (false === $user->is_admin)
            return false;

        return $solicitud->finalizado_at === null; // si es null, se puede actualizar
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Solicitud $solicitud): bool
    {
        return $user->is_admin;
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, Solicitud $solicitud): bool
    {
        return false;
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, Solicitud $solicitud): bool
    {
        return false;
    }
}
