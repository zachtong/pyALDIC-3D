"""Weak-match check translations (ADVANCED section), 7 locales.

``BATCH`` maps locale -> {English source -> translation}, merged by
``tools/fill_translations.py``. Terms follow the existing catalog ("Stereo
check" = 立体校验 / 立體校驗 / ステレオチェック / 스테레오 검사 / Stereoprüfung /
Contrôle stéréo / Comprobación estéreo, "correlation mismatch" = 相关失配 /
相關失配 / 相関ミスマッチ / 상관 불일치 / Korrelationsabweichung / écart de
corrélation / desajuste de correlación) and introduce "weak-match check" =
弱匹配校验 / 弱匹配校驗 / 弱マッチチェック / 약한 매칭 검사 / Prüfung schwacher
Zuordnungen / Contrôle des appariements faibles / Comprobación de coincidencias
débiles.
"""
# ruff: noqa: E501, RUF001

from __future__ import annotations

_LOCALES = ("zh_CN", "zh_TW", "ja", "ko", "de", "fr", "es")

_TIP = (
    "Weak-match check: a left/right match whose correlation mismatch\n"
    "is above the Stereo check but at most this value is kept when\n"
    "its 3D point lies on the surface of the stronger matches around\n"
    "it. Default 1.0; 0 keeps only the Stereo check."
)

# (source, zh_CN, zh_TW, ja, ko, de, fr, es)
_ROWS: list[tuple[str, str, str, str, str, str, str, str]] = [
    (
        "Weak-match check",
        "弱匹配校验",
        "弱匹配校驗",
        "弱マッチチェック",
        "약한 매칭 검사",
        "Prüfung schwacher Zuordnungen",
        "Contrôle des appariements faibles",
        "Comprobación de coincidencias débiles",
    ),
    (
        _TIP,
        "弱匹配校验：相关失配高于立体校验阈值、但不超过此值的左右匹配，\n"
        "若其三维点位于周围较强匹配点构成的表面上，则予以保留。\n"
        "默认 1.0；设为 0 时只使用立体校验。",
        "弱匹配校驗：相關失配高於立體校驗閾值、但不超過此值的左右匹配，\n"
        "若其三維點位於周圍較強匹配點構成的表面上，則予以保留。\n"
        "預設 1.0；設為 0 時只使用立體校驗。",
        "弱マッチチェック：相関ミスマッチがステレオチェックを上回るがこの値以下の\n"
        "左右マッチは、その 3D 点が周囲のより強いマッチの表面上にあれば保持します。\n"
        "既定値 1.0。0 にするとステレオチェックのみを使います。",
        "약한 매칭 검사: 상관 불일치가 스테레오 검사보다 크지만 이 값 이하인\n"
        "좌우 매칭은, 그 3D 점이 주변의 더 강한 매칭이 이루는 표면 위에 있으면 유지합니다.\n"
        "기본값 1.0; 0이면 스테레오 검사만 사용합니다.",
        "Prüfung schwacher Zuordnungen: Eine Links-rechts-Zuordnung, deren\n"
        "Korrelationsabweichung über der Stereoprüfung, aber höchstens bei diesem\n"
        "Wert liegt, bleibt erhalten, wenn ihr 3D-Punkt auf der Oberfläche der\n"
        "stärkeren Zuordnungen ringsum liegt. Standard 1,0; 0 nutzt nur die Stereoprüfung.",
        "Contrôle des appariements faibles : un appariement gauche-droite dont l'écart\n"
        "de corrélation dépasse le contrôle stéréo sans excéder cette valeur est conservé\n"
        "si son point 3D se trouve sur la surface des appariements plus forts qui\n"
        "l'entourent. Par défaut 1,0 ; 0 n'applique que le contrôle stéréo.",
        "Comprobación de coincidencias débiles: una coincidencia izquierda-derecha cuyo\n"
        "desajuste de correlación supera la comprobación estéreo pero no este valor se\n"
        "conserva si su punto 3D está sobre la superficie de las coincidencias más\n"
        "fuertes que la rodean. Predeterminado 1,0; 0 usa solo la comprobación estéreo.",
    ),
]

BATCH: dict[str, dict[str, str]] = {
    loc: {row[0]: row[1 + i] for row in _ROWS} for i, loc in enumerate(_LOCALES)
}
