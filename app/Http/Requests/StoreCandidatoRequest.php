<?php

namespace App\Http\Requests;

use App\Models\Candidato;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Gate;

class StoreCandidatoRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return Gate::check('create', Candidato::class);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'nummat' => 'required|string',
            'codper' => 'required|string',
            'codalu' => 'required|string',
            'alumno' => 'required|string',
            'cod_esc' => 'required|string',
            'cod_beca' => 'required|string',
            'cod_motivo' => 'required|string',
        ];
    }

    public function after(): array
    {
        return [
            function ($validator) {
                $codper = $this->codper;

                $exists = Candidato::query()->where([
                    'nummat' => $this->nummat,
                    'codper' => $codper,
                ])->exists();

                if ($exists) {
                    $validator->errors()->add('codper', "El candidato ya existe para el periodo {$codper}");
                }
            },

        ];
    }
}
