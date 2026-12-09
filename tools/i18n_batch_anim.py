"""Animation export translations (combined video, axes glyph), 7 locales.

``BATCH`` maps locale -> {English source -> translation}, merged by
``tools/fill_translations.py``. Terms follow the existing catalog ("colorbar" =
色条 / 色條 / カラーバー / 컬러바 / Farbleiste / barre de couleur / barra de
color, "field" = 场 / 場 / フィールド / 필드 / Feld / champ / campo, "strain" =
应变 / 應變 / ひずみ / 변형률 / Dehnung / déformation / deformación,
"displacement" = 位移 / 位移 / 変位 / 변위 / Verschiebung / déplacement /
desplazamiento).
"""
# ruff: noqa: E501, RUF001

from __future__ import annotations

_LOCALES = ("zh_CN", "zh_TW", "ja", "ko", "de", "fr", "es")

_COMBINE_TIP = (
    "Write one video per camera with every enabled field next to the\n"
    "others, each with its own colorbar, instead of one video per field."
)
_AXES_TIP = (
    "Draw the axes each field is reported in, lower left: displacement\n"
    "in the left-camera frame (y down the image, z away from the camera),\n"
    "strain in its strain frame (by default y up the image, z towards\n"
    "the viewer). A dot means towards the viewer, a cross away."
)

# (source, zh_CN, zh_TW, ja, ko, de, fr, es)
_ROWS: list[tuple[str, str, str, str, str, str, str, str]] = [
    (
        "All fields side by side in one video",
        "所有场并排输出为一个视频",
        "所有場並排輸出為一個影片",
        "すべてのフィールドを 1 本の動画に並べる",
        "모든 필드를 한 동영상에 나란히",
        "Alle Felder nebeneinander in einem Video",
        "Tous les champs côte à côte dans une vidéo",
        "Todos los campos lado a lado en un vídeo",
    ),
    (
        _COMBINE_TIP,
        "每个相机输出一个视频，所有勾选的场并排排列，\n各自带色条，而不是每个场单独一个视频。",
        "每台相機輸出一個影片，所有勾選的場並排排列，\n各自帶色條，而不是每個場單獨一個影片。",
        "フィールドごとに 1 本ではなく、カメラごとに 1 本の動画に、\n"
        "有効なすべてのフィールドをそれぞれのカラーバー付きで並べて書き出します。",
        "필드마다 동영상을 만드는 대신, 카메라마다 하나의 동영상에\n"
        "활성화된 모든 필드를 각자의 컬러바와 함께 나란히 씁니다.",
        "Schreibt pro Kamera ein Video mit allen aktivierten Feldern\n"
        "nebeneinander, jedes mit eigener Farbleiste, statt eines Videos pro Feld.",
        "Écrit une vidéo par caméra avec tous les champs activés côte à côte,\n"
        "chacun avec sa barre de couleur, au lieu d'une vidéo par champ.",
        "Escribe un vídeo por cámara con todos los campos activados uno junto\n"
        "a otro, cada uno con su barra de color, en lugar de un vídeo por campo.",
    ),
    (
        "Show coordinate axes",
        "显示坐标轴",
        "顯示座標軸",
        "座標軸を表示",
        "좌표축 표시",
        "Koordinatenachsen anzeigen",
        "Afficher les axes",
        "Mostrar los ejes",
    ),
    (
        _AXES_TIP,
        "在左下角画出各场所用的坐标轴：位移在左相机坐标系中\n"
        "（y 沿图像向下，z 远离相机），应变在其应变坐标系中\n"
        "（默认 y 沿图像向上，z 指向观察者）。\n"
        "圆点表示指向观察者，叉号表示远离观察者。",
        "在左下角畫出各場所用的座標軸：位移在左相機座標系中\n"
        "（y 沿影像向下，z 遠離相機），應變在其應變座標系中\n"
        "（預設 y 沿影像向上，z 指向觀察者）。\n"
        "圓點表示指向觀察者，叉號表示遠離觀察者。",
        "各フィールドの座標軸を左下に描きます：変位は左カメラ座標系\n"
        "（y は画像の下向き、z はカメラから遠ざかる向き）、ひずみはそのひずみ\n"
        "座標系（既定では y は画像の上向き、z は観察者向き）。\n"
        "点は観察者向き、× は観察者から遠ざかる向きを表します。",
        "각 필드의 좌표축을 왼쪽 아래에 그립니다: 변위는 왼쪽 카메라 좌표계\n"
        "(y는 영상 아래쪽, z는 카메라에서 멀어지는 방향), 변형률은 해당 변형률\n"
        "좌표계(기본값: y는 영상 위쪽, z는 관찰자 쪽).\n"
        "점은 관찰자 쪽, 가위표는 관찰자에서 멀어지는 방향입니다.",
        "Zeichnet unten links die Achsen jedes Feldes: Verschiebung im Koordinaten-\n"
        "system der linken Kamera (y im Bild nach unten, z von der Kamera weg),\n"
        "Dehnung in ihrem Dehnungssystem (standardmäßig y im Bild nach oben,\n"
        "z zum Betrachter). Punkt = zum Betrachter, Kreuz = vom Betrachter weg.",
        "Dessine en bas à gauche les axes de chaque champ : le déplacement dans le\n"
        "repère de la caméra gauche (y vers le bas de l'image, z s'éloignant de la\n"
        "caméra), la déformation dans son repère (par défaut y vers le haut de\n"
        "l'image, z vers l'observateur). Point : vers l'observateur ; croix : s'en éloignant.",
        "Dibuja abajo a la izquierda los ejes de cada campo: el desplazamiento en el\n"
        "sistema de la cámara izquierda (y hacia abajo en la imagen, z alejándose de\n"
        "la cámara), la deformación en su sistema (por defecto y hacia arriba en la\n"
        "imagen, z hacia el observador). Punto: hacia el observador; cruz: alejándose.",
    ),
]

_CROP_TIP = (
    "Show only the region of interest and a small margin around it,\n"
    "at full image resolution, instead of the whole camera image."
)
_ROWS += [
    (
        "Crop to the ROI",
        "裁剪到 ROI",
        "裁切到 ROI",
        "ROI に切り抜く",
        "ROI로 자르기",
        "Auf die ROI zuschneiden",
        "Recadrer sur la ROI",
        "Recortar a la ROI",
    ),
    (
        _CROP_TIP,
        "只显示感兴趣区域及其周围的一小圈边距（保持原图分辨率），\n而不是整幅相机图像。",
        "只顯示感興趣區域及其周圍的一小圈邊距（保持原圖解析度），\n而不是整幅相機影像。",
        "カメラ画像全体ではなく、関心領域とその周囲の小さな余白だけを\n"
        "元の画像解像度で表示します。",
        "카메라 영상 전체 대신 관심 영역과 그 주변의 작은 여백만\n원본 영상 해상도로 표시합니다.",
        "Zeigt nur den interessierenden Bereich mit einem kleinen Rand in voller\n"
        "Bildauflösung statt des ganzen Kamerabildes.",
        "N'affiche que la région d'intérêt et une petite marge autour, à pleine\n"
        "résolution, au lieu de toute l'image de la caméra.",
        "Muestra solo la región de interés y un pequeño margen alrededor, con la\n"
        "resolución completa de la imagen, en lugar de toda la imagen de la cámara.",
    ),
]

BATCH: dict[str, dict[str, str]] = {
    loc: {row[0]: row[1 + i] for row in _ROWS} for i, loc in enumerate(_LOCALES)
}
