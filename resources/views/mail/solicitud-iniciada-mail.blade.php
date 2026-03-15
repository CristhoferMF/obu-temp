<div>
    <!-- It is never too late to be what you might have been. - George Eliot -->
</div>
@php
    // Asumiendo que el componente recibe una instancia de Solicitud como prop.
    /** @var \App\Models\Solicitud $solicitud */
@endphp

<x-mail-layout title="Solicitud Iniciada">
    <x-slot name="header">
        Estimado(a) {{ $solicitud->m_cliente->alumno ?? 'Estudiante' }}:
    </x-slot>

    <p class="parrafo">
        Confirmamos que su solicitud para el beneficio de <b>{{ $solicitud->tBeneficioBeca->desc_beca }}</b>
        <b>(ID {{ $solicitud->id }})</b> ha sido registrada e iniciada correctamente en nuestro sistema.
    </p>

    <p class="parrafo">
        A continuación, se detalla la información de su trámite:
    </p>

    <table width="100%" border="0" cellpadding="5" cellspacing="0" style="margin-top: 15px; margin-bottom: 20px;">
        <tr>
            <td width="30%" style="font-size: 14px; font-weight: bold; color: #444444;">Beca:</td>
            <td width="70%" style="font-size: 14px; color: #444444;">{{ $solicitud->t_beneficio_beca->desc_beca }}
            </td>
        </tr>
        <tr>
            <td width="30%" style="font-size: 14px; font-weight: bold; color: #444444;">Tipo de Motivo:</td>
            <td width="70%" style="font-size: 14px; color: #444444;">{{ $solicitud->t_beneficio_motivo->tipo_motivo }}
            </td>
        </tr>
        <tr>
            <td width="30%" style="font-size: 14px; font-weight: bold; color: #444444;">Motivo Específico:</td>
            <td width="70%" style="font-size: 14px; color: #444444;">{{ $solicitud->t_beneficio_motivo->desc_motivo }}
            </td>
        </tr>
        <tr>
            <td style="font-size: 14px; font-weight: bold; color: #444444;">N° de Matrícula:</td>
            <td style="font-size: 14px; color: #444444;">{{ $solicitud->nummat }}</td>
        </tr>
        <tr>
            <td style="font-size: 14px; font-weight: bold; color: #444444;">Período Académico:</td>
            <td style="font-size: 14px; color: #444444;">{{ $solicitud->periodo->codperiodo ?? $solicitud->codper }}
            </td>
        </tr>
        <tr>
            <td style="font-size: 14px; font-weight: bold; color: #444444;">Fecha de Inicio:</td>
            <td style="font-size: 14px; color: #444444;">{{ $solicitud->iniciado_at->format('d/m/Y H:i A') }}</td>
        </tr>
    </table>

    <p class="parrafo">
        Su solicitud se encuentra actualmente en estado:
    </p>
    <div class="etiqueta" style="margin: 10px 0;">EN TRÁMITE</div>

    <p class="parrafo" style="margin-top: 20px;">
        Puede realizar el seguimiento de su solicitud y verificar cualquier actualización o requisito pendiente a través
        su portal.
    </p>

    <x-slot name="footer">
        <p class="parrafo" style="margin-top: 30px; font-style: italic;">
            Atentamente, <br>
            Oficina de Bienestar Universitario (OBU)
        </p>
    </x-slot>
</x-mail-layout>