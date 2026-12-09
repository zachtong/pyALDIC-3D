"""Temporal-FFT honesty translations after the al-dic 1.2 port, 7 locales.

``BATCH`` maps locale -> {English source -> translation}, merged by
``tools/fill_translations.py``. Terms follow the existing catalog ("Initial
Guess" = 初值 / 初值 / 初期値 / 초기값 / Startwert / Estimation initiale /
Estimación inicial, "Tracking Mode" = 跟踪模式 / 追蹤模式 / 追跡モード / 추적 모드 /
Verfolgungsmodus / Mode de suivi / Modo de seguimiento, "Previous frame" =
上一帧 / 上一幀 / 前フレーム / 이전 프레임 / Vorheriger Frame / Image précédente /
Fotograma anterior, "Accumulative" = 累积式 / 累積式 / 累積式 / 누적형 / Akkumulativ /
Cumulatif / Acumulativo, "Starting Point" = 种子点 / 種子點 / シード点 / 시드점 /
Startpunkte / Points de départ / Puntos de inicio, "epipolar line" = 极线 / 極線 /
エピポーラ線 / 에피폴라 선 / Epipolarlinie / ligne épipolaire / línea epipolar).
"""
# ruff: noqa: E501, RUF001

from __future__ import annotations

_LOCALES = ("zh_CN", "zh_TW", "ja", "ko", "de", "fr", "es")

_INACTIVE = (
    "Inactive with the current Initial Guess / Tracking Mode: with\n"
    "Previous frame in Accumulative mode every frame starts from the\n"
    "previous result and no FFT runs, so this control has no effect."
)
_FFT_TIP = (
    "Full-grid FFT cross-correlation seeds every frame's temporal\n"
    "match; the search radius is the Temporal Search parameter.\n"
    "The frame-1 left-right match does not use FFT: without a\n"
    "Starting Point, probe patches matched along the epipolar lines\n"
    "centre its search."
)

# (source, zh_CN, zh_TW, ja, ko, de, fr, es)
_ROWS: list[tuple[str, str, str, str, str, str, str, str]] = [
    (
        _INACTIVE,
        "在当前的初值 / 跟踪模式下不起作用：累积式模式下选择上一帧时，\n"
        "每一帧都从上一帧的结果开始，不运行 FFT，\n"
        "因此此设置没有作用。",
        "在目前的初值 / 追蹤模式下不起作用：累積式模式下選擇上一幀時，\n"
        "每一幀都從上一幀的結果開始，不執行 FFT，\n"
        "因此此設定沒有作用。",
        "現在の初期値 / 追跡モードでは無効です：累積式モードで前フレームを\n"
        "選ぶと、各フレームは前の結果から開始し FFT は実行されないため、\n"
        "この設定は効果がありません。",
        "현재 초기값 / 추적 모드에서는 비활성입니다: 누적형 모드에서 이전 프레임을\n"
        "선택하면 모든 프레임이 이전 결과에서 시작하고 FFT가 실행되지 않으므로\n"
        "이 설정은 효과가 없습니다.",
        "Inaktiv mit dem aktuellen Startwert / Verfolgungsmodus: Mit\n"
        "„Vorheriger Frame“ im akkumulativen Modus startet jedes Bild vom\n"
        "vorherigen Ergebnis und es läuft keine FFT; diese Einstellung wirkt nicht.",
        "Inactif avec l'estimation initiale / le mode de suivi actuels : avec\n"
        "« Image précédente » en mode cumulatif, chaque image part du résultat\n"
        "précédent et aucune FFT n'est exécutée ; ce réglage est sans effet.",
        "Inactivo con la estimación inicial / el modo de seguimiento actuales:\n"
        "con «Fotograma anterior» en modo acumulativo cada fotograma parte del\n"
        "resultado anterior y no se ejecuta FFT; este ajuste no tiene efecto.",
    ),
    (
        _FFT_TIP,
        "全网格 FFT 互相关为每一帧的时序匹配提供初值；\n"
        "搜索半径即“时序搜索”参数。\n"
        "第一帧的左右匹配不使用 FFT：没有种子点时，\n"
        "由沿极线匹配的探测块确定其搜索中心。",
        "全網格 FFT 互相關為每一幀的時序匹配提供初值；\n"
        "搜尋半徑即「時序搜尋」參數。\n"
        "第一幀的左右匹配不使用 FFT：沒有種子點時，\n"
        "由沿極線匹配的探測塊決定其搜尋中心。",
        "全グリッドの FFT 相互相関が各フレームの時間方向マッチングの初期値を\n"
        "与えます。探索半径は「時系列探索」パラメータです。\n"
        "1 フレーム目の左右マッチングは FFT を使いません：シード点がない場合、\n"
        "エピポーラ線に沿って照合したプローブパッチが探索の中心を決めます。",
        "전체 격자 FFT 상호상관이 모든 프레임의 시간 방향 매칭 초기값을 제공합니다.\n"
        "탐색 반경은 '시간 탐색' 매개변수입니다.\n"
        "첫 프레임의 좌우 매칭은 FFT를 사용하지 않습니다: 시드점이 없으면\n"
        "에피폴라 선을 따라 매칭한 프로브 패치가 탐색 중심을 정합니다.",
        "Die FFT-Kreuzkorrelation über das ganze Gitter liefert den Startwert für\n"
        "die zeitliche Zuordnung jedes Bildes; der Suchradius ist der Parameter\n"
        "„Zeitliche Suche“. Die Links-rechts-Zuordnung von Bild 1 nutzt keine\n"
        "FFT: ohne Startpunkte zentrieren entlang der Epipolarlinien zugeordnete\n"
        "Sondenfelder ihre Suche.",
        "La corrélation croisée FFT sur toute la grille initialise l'appariement\n"
        "temporel de chaque image ; le rayon de recherche est le paramètre\n"
        "« Recherche temporelle ». L'appariement gauche-droite de l'image 1\n"
        "n'utilise pas la FFT : sans point de départ, des imagettes sondes\n"
        "appariées le long des lignes épipolaires centrent sa recherche.",
        "La correlación cruzada FFT de toda la malla inicializa el emparejamiento\n"
        "temporal de cada fotograma; el radio de búsqueda es el parámetro\n"
        "«Búsqueda temporal». El emparejamiento izquierda-derecha del fotograma 1\n"
        "no usa FFT: sin punto de inicio, parches sonda emparejados a lo largo de\n"
        "las líneas epipolares centran su búsqueda.",
    ),
]

BATCH: dict[str, dict[str, str]] = {
    loc: {row[0]: row[1 + i] for row in _ROWS} for i, loc in enumerate(_LOCALES)
}
