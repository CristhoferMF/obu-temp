<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CompleteAndSaveFichaIngresanteRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->route('fichaIngresante')->completed_at === null;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'ficha_alumno' => 'required|array',
            'ficha_alumno.cod_est_civ' => 'required|string|max:2',
            'ficha_alumno.sexo' => 'required|string|in:M,F|max:1',
            'ficha_alumno.cel' => 'required|string|max:20',
            'ficha_alumno.tel' => 'nullable|string|max:20',
            'ficha_alumno.mail_pers' => 'required|email|max:255',
            'ficha_alumno.ubigeo_dom' => 'required|string|max:6',
            'ficha_alumno.dir_dom' => 'required|string|max:255',
            'ficha_alumno.is_alt_ubigeo' => 'required|boolean',
            'ficha_alumno.ubigeo_alt' => 'required_if:ficha_alumno.is_alt_ubigeo,true|nullable|string|max:6',
            'ficha_alumno.dir_alt' => 'required_if:ficha_alumno.is_alt_ubigeo,true|nullable|string|max:255',
            'ficha_alumno.cod_inst_proc' => 'required|string|max:2',
            'ficha_alumno.inst_proc' => 'required|string|max:255',
            'ficha_alumno.has_trabajo' => 'required|boolean',
            'ficha_alumno.dir_trabajo' => 'required_if:ficha_alumno.has_trabajo,true|nullable|string|max:255',
            'ficha_alumno.if_aporta_pension' => 'required|boolean',
            'ficha_alumno.cod_seg_med' => 'required|string|max:2',
            'ficha_alumno.cod_sang' => 'required|string|max:2',
            'ficha_alumno.if_discapacidad' => 'required|boolean',
            'ficha_alumno.if_enfermedad' => 'required|boolean',
            'ficha_alumno.if_hermanos' => 'required|boolean',
            'ficha_alumno.hermanos_comentario' => 'required_if:ficha_alumno.if_hermanos,true|nullable|string|max:1000',
            'ficha_alumno.comentarios' => 'nullable|string|max:2000',
            'parientes' => 'nullable|array',
            'parientes.*.ap' => 'required|string|max:100',
            'parientes.*.am' => 'required|string|max:100',
            'parientes.*.nombres' => 'required|string|max:100',
            'parientes.*.fec_nac' => 'required|date',
            'parientes.*.tipo_parentesco' => 'required|string|max:50',
            'parientes.*.cod_est_civ' => 'required|string|max:2',
            'parientes.*.ocupacion' => 'nullable|string|max:100',
            'parientes.*.centro_ocupacion' => 'nullable|string|max:255',
            'parientes.*.dir_ocupacion' => 'nullable|string|max:255',
            'parientes.*.celular' => 'required|string|max:20',
            'parientes.*.is_paga_pension' => 'required|boolean',
        ];
    }
}
