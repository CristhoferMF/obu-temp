<?php

namespace App\Http\Requests;

use App\Models\Requisito;
use Illuminate\Foundation\Http\FormRequest;

class StoreRequisitoRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()->can('create', Requisito::class);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'solicitud_id' => 'required|integer',
            'className' => 'required|string',
            'nombre' => 'required|string',
            'descripcion' => 'nullable|string',
            'rules' => 'nullable|string',
            'value' => 'nullable|string',
            'file_path' => 'nullable|string',
            'file_name' => 'nullable|string',
        ];
    }
}
