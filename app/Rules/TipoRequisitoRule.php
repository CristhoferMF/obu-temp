<?php

namespace App\Rules;

use App\Classes\TipoRequisito\AdjuntoTipoRequisito;
use Closure;
use Illuminate\Contracts\Validation\DataAwareRule;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class TipoRequisitoRule implements ValidationRule, DataAwareRule
{
    /**
     * All of the data under validation.
     *
     * @var array<string, mixed>
     */
    protected $data = [];

    /**
     * Set the data under validation.
     *
     * @param  array<string, mixed>  $data
     */
    public function setData(array $data): static
    {
        $this->data = $data;

        return $this;
    }

    /**
     * Run the validation rule.
     *
     * @param  \Closure(string, ?string=): \Illuminate\Translation\PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if ($this->data['className'] === AdjuntoTipoRequisito::class) {
            $validator = Validator::make(
                data: ['file' => $value],
                rules: ['file' => $this->data['rules']]
            );
            if ($validator->fails()) {
                $fail($validator->errors()->first());
            }
            return;
        }
    }
}
