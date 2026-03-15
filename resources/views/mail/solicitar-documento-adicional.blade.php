@php
    // Asumiendo que el componente recibe una instancia de Solicitud como prop.
    /** @var \App\Models\Solicitud $solicitud */
    // Además, necesitas pasar la información del documento solicitado/observado.
    // Usaremos variables hipotéticas $nombreDocumento y $motivoObservacion.
    /** @var string $nombreDocumento El nombre del documento solicitado (ej: 'Acta de Nacimiento Actualizada') */
    /** @var string $motivoObservacion La descripción del motivo (ej: 'El documento presentado no es legible.') */
@endphp

<x-mail-layout title="Solicitud En Espera - Documento Requerido">
    <x-slot name="header">
        Estimado(a) {{ $solicitud->m_cliente->alumno ?? 'Estudiante' }}:
    </x-slot>

    <p class="parrafo">
        Hemos revisado su solicitud de <b>{{ $solicitud->tBeneficioBeca->desc_beca }}</b>
        <b>(ID {{ $solicitud->id }})</b> y se ha puesto en estado <b>EN ESPERA</b> debido a la necesidad de subsanar una
        observación y adjuntar un documento adicional.
    </p>

    <p class="parrafo">
        Para <b>continuar</b> con el trámite, le solicitamos ingresar al portal y adjuntar el siguiente archivo:
    </p>

    <table class="border" width="100%" border="0" cellpadding="5" cellspacing="0"
        style="margin-top: 15px; margin-bottom: 25px; border-collapse: collapse; text-align: left;">
        <tr>
            <td width="30%"
                style="font-size: 14px; font-weight: bold; background-color: #fce7cf; color: #444444; border: 1px solid #cccccc; padding: 10px;">
                Documento Solicitado:</td>
            <td width="70%" style="font-size: 14px; color: #000000; border: 1px solid #cccccc; padding: 10px;">
                {{ $nombreDocumento }}
            </td>
        </tr>
        <tr>
            <td
                style="font-size: 14px; font-weight: bold; background-color: #fce7cf; color: #444444; border: 1px solid #cccccc; padding: 10px;">
                Motivo de la Observación:</td>
            <td style="font-size: 14px; color: #000000; border: 1px solid #cccccc; padding: 10px;">
                {{ $motivoObservacion }}
            </td>
        </tr>
    </table>

    <p class="parrafo">
        Su solicitud se encuentra actualmente en estado:
    </p>
    {{-- Color ajustado a un azul/gris que sugiere pausa o espera, manteniendo la estructura de la etiqueta --}}
    <div class="etiqueta" style="margin: 10px 0; background: #26a69a; color: #ffffff; font-weight: bold;">EN ESPERA
    </div>

    <p class="parrafo" style="margin-top: 20px;">
        Por favor, cargar el documento requerido a la brevedad posible. Una vez subsanada la observación, su solicitud
        será retomada y volverá a ser evaluada.
    </p>

    <x-slot name="footer">
        <p class="parrafo" style="margin-top: 30px; font-style: italic;">
            Gracias por su colaboración, <br>
            Oficina de Bienestar Universitario (OBU)
        </p>
    </x-slot>
</x-mail-layout>