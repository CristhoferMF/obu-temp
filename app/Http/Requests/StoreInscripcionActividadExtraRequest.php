<?php

namespace App\Http\Requests;

use App\Models\InscripcionActividadExtra;
use Illuminate\Foundation\Http\FormRequest;

class StoreInscripcionActividadExtraRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $existsDuplicado = InscripcionActividadExtra
            ::where([
                'nummat' => $this->user()->num_mat,
                'codper' => $this->codper,
                'm_curso_act_ext_id' => $this->m_curso_act_ext_id
            ])
            ->exists(); // INFO: evitar duplicados

        return false === $existsDuplicado;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'm_curso_act_ext_id' => 'required',
            'codper' => 'required',
            'mail_pers' => 'required|email',
            'cel' => 'required|numeric',
        ];
    }
}
