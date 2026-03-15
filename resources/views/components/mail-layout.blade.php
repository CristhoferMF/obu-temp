@props(["footer" => "", "header" => "", "title" => "Document", "description" => ""])
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{{ $title }}</title>
    @if($description)
    <style>
        .preheader { display: none !important; visibility: hidden; opacity: 0; color: transparent; height: 0; width: 0; max-height: 0; max-width: 0; overflow: hidden; mso-hide: all; }
    </style>
    @endif
    <style>
        .border tr td {
            border: 1px solid #cccccc;
            padding: 10px;
        }

        .marco {
            border: 1px solid #cccccc;
            padding: 0px;
        }

        .titulo {
            color: #000000;
            font-size: 14px;
        }

        .etiqueta {
            background: #ffa726;
            color: #ffffff;
            padding: 4px 20px;
            border-radius: 50px;
            font-size: 14px;
            width: fit-content !important;
            text-align: center !important;
            max-width: 200px !important;
        }

        .tabla {
            background-color: #f1f1f1;
            border-radius: 16px;
        }

        .parrafo {
            color: #444444;
            line-height: 1.4;
            font-size: 14px;
            text-align: justify;
        }
    </style>
</head>

<body>
    @if($description)
    <div class="preheader">{{ $description }}</div>
    @endif
    <table style="font-family: Verdana, Geneva, Tahoma, sans-serif" width="700" border="0" cellpadding="0"
        cellspacing="10" align="center">
        <tr>
            <td colspan="2">
                <img src="{{ asset("images/header_notificaciones_usuario.jpg") }}" alt="Header"
                    style="display: block; border: 0" width="100%" />
            </td>
        </tr>

        <tr>
            <td>
                <table class="tabla" width="100%" align="center" border="0">
                    <tr>
                        <td>
                            <table class="parrafo" width="90%" align="center" border="0">
                                <tr height="35">
                                    <td></td>
                                </tr>
                                <tr>
                                    <td class="titulo">
                                        {{ $header }}
                                    </td>
                                </tr>
                                <tr height="10">
                                    <td></td>
                                </tr>
                                <tr>
                                    <td>
                                        {{ $slot }}
                                    </td>
                                </tr>

                                <tr align="left">
                                    <td>
                                        {{ $footer }}
                                    </td>
                                </tr>
                                <tr height="35">
                                    <td></td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
        <tr>
            <td colspan="2">
                <img src="https://fcctp.usmp.edu.pe/images/emailings/fcctp/footer_mesa_partes.jpg" alt="Footer"
                    style="display: block; border: 0" width="100%" />
            </td>
        </tr>
    </table>
</body>

</html>
