@php
    // Asumiendo que el componente recibe una instancia de Solicitud como prop.
    /** @var \App\Models\Solicitud $solicitud */
    // Además, necesitas pasar el mensaje de rechazo.
    /** @var string $mensajeRechazo La descripción del motivo/instrucción. */
@endphp

<x-mail-layout title="¡Solicitud Rechazada!">

    <x-slot name="header">
        Estimado(a) {{ $solicitud->m_cliente->alumno ?? 'Estudiante' }}:
    </x-slot>

    <p class="parrafo">
        Lamentamos informarle que su solicitud para el beneficio de
        <b>{{ $solicitud->tBeneficioBeca->desc_beca }}</b>
        <b>(ID {{ $solicitud->id }})</b> ha sido <b>RECHAZADA</b>.
    </p>

    <p class="parrafo">
        A continuación, el mensaje de parte del equipo de evaluación con los motivos y/o los pasos a seguir:
    </p>

    <table class="border" width="100%" border="0" cellpadding="5" cellspacing="0"
        style="margin-top: 15px; margin-bottom: 25px; border-collapse: collapse; text-align: left;">
        <tr>
            <td width="30%"
                style="font-size: 14px; font-weight: bold; background-color: #fce7e7; color: #444444; border: 1px solid #cccccc; padding: 10px;">
                Estado Actual:</td>
            {{-- Usando <b>RECHAZADA</b> y color ajustado a un rojo/rosa suave --}}
            <td width="70%" style="font-size: 14px; color: #000000; border: 1px solid #cccccc; padding: 10px;">
                <b>RECHAZADA</b>
            </td>
        </tr>
        <tr>
            <td
                style="font-size: 14px; font-weight: bold; background-color: #fce7e7; color: #444444; border: 1px solid #cccccc; padding: 10px;">
                Mensaje de Evaluación:</td>
            <td style="font-size: 14px; color: #000000; border: 1px solid #cccccc; padding: 10px;">
                {{ $mensajeRechazo }}
            </td>
        </tr>
    </table>

    <p class="parrafo">
        Su solicitud se encuentra actualmente en estado:
    </p>
    {{-- Color ajustado a un rojo para la etiqueta que sugiere rechazo --}}
    <div class="etiqueta" style="margin: 10px 0; background: #f44336; color: #ffffff; font-weight: bold;">RECHAZADO
    </div>

    <p class="parrafo" style="margin-top: 20px;">
        Le invitamos a ingresar a su portal para revisar los detalles completos y, en caso de ser posible, las
        instrucciones para una posible reconsideración o postulación futura.
    </p>

    <x-slot name="footer">
        <p class="parrafo" style="margin-top: 30px; font-style: italic;">
            Atentamente, <br>
            Oficina de Bienestar Universitario (OBU)
        </p>
    </x-slot>
</x-mail-layout>