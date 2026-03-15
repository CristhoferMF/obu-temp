<?php

namespace App\Http\Requests;

use App\Models\Solicitud;

class StoreRenovarSolicitudRequest extends StoreSolicitudRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()->can('create', Solicitud::class);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'tipoSolicitudClassName' => 'required',
            'comentarios_solicitud' => 'required',
            'codper' => 'required',
            'requisitos' => 'array',
        ];
    }

    protected function numMat(): string
    {
        return $this->user()->num_mat;
    }
}
