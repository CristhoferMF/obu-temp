<?php

namespace App\Http\Requests;

use App\Models\Candidato;
use App\Models\Solicitud;
use FcctpUsmp\MasterDatabase\Models\MCliente;
use Illuminate\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;

class StoreSolicitudRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()->can('create', Solicitud::class) && $this->user()->is_admin;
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
            'comentarios_solicitud' => 'nullable|string',
            'codper' => 'required',
            'nummat' => 'required',
        ];
    }

    protected function numMat(): string
    {
        return $this->input('nummat');
    }

    public function after(): array
    {
        return [
            function ($validator) {
                $numMat = $this->numMat();
                $periodo = $this->input('codper');

                if (empty(MCliente::query()->where(['nummat' => $numMat])->first()?->mail_inst)) {
                    $validator->errors()->add('tipoSolicitudClassName', 'El correo electrónico no se encuentra registrado.');
                }

                if (
                    empty(Candidato::query()
                        ->where(['nummat' => $numMat, 'codper' => $periodo])
                        ->exists() && self::class === StoreSolicitudRequest::class)
                ) {
                    $validator->errors()->add('codper', "No es candidato para el periodo {$periodo}.");
                }
            },
            function (Validator $validator) {
                $numMat = $this->numMat();
                $periodo = $this->input('codper');

                if (Solicitud::firstByNummatAndCodper($numMat, $periodo)) {
                    $validator->errors()->add(
                        'codper',
                        'Ya tiene una solicitud en trámite para este periodo'
                    );
                }
            }
        ];
    }
}
