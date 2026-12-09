"""Strain gap-filling translations (Strain window "Fill gaps in the ROI"), 7 locales.

``BATCH`` maps locale -> {English source -> translation}, merged by
``tools/fill_translations.py``. Terms follow the existing catalog ("ROI" kept as
ROI in every locale, "strain" = 应变 / 應變 / ひずみ / 변형률 / Dehnung /
déformation / deformación, "displacement" = 位移 / 位移 / 変位 / 변위 /
Verschiebung / déplacement / desplazamiento, "node" = 节点 / 節點 / ノード /
노드 / Knoten / nœud / nodo) and introduce "fill gaps" = 填补空缺 / 填補空缺 /
欠損を補間 / 빈 곳 채우기 / Lücken füllen / Combler les lacunes / Rellenar huecos.
"""
# ruff: noqa: E501, RUF001

from __future__ import annotations

_LOCALES = ("zh_CN", "zh_TW", "ja", "ko", "de", "fr", "es")

_TIP = (
    "Interpolates the reference position and displacement of every\n"
    "ROI node without a measured point (smooth interpolation inside\n"
    "the measured area, thin-plate spline at its rim) before the\n"
    "strain fit, so every ROI node gets a strain value.\n"
    "Filled nodes are interpolated, not measured; the export marks\n"
    "them (strain_filled). Displacement is never changed."
)

# (source, zh_CN, zh_TW, ja, ko, de, fr, es)
_ROWS: list[tuple[str, str, str, str, str, str, str, str]] = [
    (
        "Fill gaps in the ROI",
        "填补 ROI 内的空缺",
        "填補 ROI 內的空缺",
        "ROI 内の欠損を補間",
        "ROI 내 빈 곳 채우기",
        "Lücken in der ROI füllen",
        "Combler les lacunes de la ROI",
        "Rellenar huecos en la ROI",
    ),
    (
        _TIP,
        "在应变拟合之前，对 ROI 内每个没有测量点的节点插值出参考位置和位移\n"
        "（测量区域内部用平滑插值，边缘用薄板样条），\n"
        "使每个 ROI 节点都有应变值。\n"
        "补出的节点是插值得到的，不是测量值；\n"
        "导出文件中会标记它们（strain_filled）。\n"
        "位移结果不会被改变。",
        "在應變擬合之前，對 ROI 內每個沒有量測點的節點內插出參考位置和位移\n"
        "（量測區域內部用平滑內插，邊緣用薄板樣條），\n"
        "使每個 ROI 節點都有應變值。\n"
        "補出的節點是內插得到的，不是量測值；\n"
        "匯出檔中會標記它們（strain_filled）。\n"
        "位移結果不會被改變。",
        "ひずみのフィッティングの前に、測定点のない ROI 内の各ノードの\n"
        "基準位置と変位を補間します（測定領域の内部は滑らかな補間、\n"
        "その縁は薄板スプライン）。これにより ROI 内のすべてのノードに\n"
        "ひずみ値が得られます。\n"
        "補間したノードは測定値ではなく補間値で、エクスポートでは\n"
        "（strain_filled）として示されます。変位は変更されません。",
        "변형률 피팅 전에 측정점이 없는 각 ROI 노드의 기준 위치와 변위를\n"
        "보간합니다(측정 영역 내부는 매끄러운 보간, 가장자리는 박판 스플라인).\n"
        "따라서 모든 ROI 노드가 변형률 값을 갖습니다.\n"
        "채워진 노드는 측정값이 아니라 보간값이며,\n"
        "내보내기에서 표시됩니다(strain_filled). 변위는 바뀌지 않습니다.",
        "Interpoliert vor der Dehnungsanpassung Referenzposition und\n"
        "Verschiebung jedes ROI-Knotens ohne Messpunkt (glatte Interpolation\n"
        "im gemessenen Bereich, Thin-Plate-Spline an dessen Rand), sodass\n"
        "jeder ROI-Knoten einen Dehnungswert erhält.\n"
        "Gefüllte Knoten sind interpoliert, nicht gemessen; der Export\n"
        "kennzeichnet sie (strain_filled). Die Verschiebung bleibt unverändert.",
        "Interpole la position de référence et le déplacement de chaque nœud\n"
        "de la ROI sans point mesuré (interpolation lisse à l'intérieur de la\n"
        "zone mesurée, spline plaque mince sur son bord) avant l'ajustement\n"
        "de la déformation, afin que chaque nœud de la ROI ait une valeur.\n"
        "Les nœuds comblés sont interpolés, non mesurés ; l'export les\n"
        "signale (strain_filled). Le déplacement n'est jamais modifié.",
        "Interpola la posición de referencia y el desplazamiento de cada nodo\n"
        "de la ROI sin punto medido (interpolación suave dentro del área\n"
        "medida, spline de placa delgada en su borde) antes del ajuste de la\n"
        "deformación, para que cada nodo de la ROI tenga un valor.\n"
        "Los nodos rellenados son interpolados, no medidos; la exportación\n"
        "los marca (strain_filled). El desplazamiento nunca se modifica.",
    ),
]

BATCH: dict[str, dict[str, str]] = {
    loc: {row[0]: row[1 + i] for row in _ROWS} for i, loc in enumerate(_LOCALES)
}
