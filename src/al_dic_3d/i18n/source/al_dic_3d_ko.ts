<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="sd_PK">
<context>
    <name>AboutDialog</name>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="36"/>
        <source>About pyALDIC-3D</source>
        <translation>pyALDIC-3D 정보</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="47"/>
        <source>Version {0}</source>
        <translation>버전 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="52"/>
        <source>Stereo (3D) digital image correlation — full-field displacement and surface strain from a calibrated camera pair.</source>
        <translation>스테레오(3D) 디지털 이미지 상관법 — 보정된 카메라 쌍으로 전영역 변위와 표면 변형률을 측정합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="63"/>
        <source>Citation: Zenodo DOI pending release.</source>
        <translation>인용: Zenodo DOI 공개 예정.</translation>
    </message>
</context>
<context>
    <name>AdvancedSection3D</name>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="38"/>
        <source>Track Both</source>
        <translation>양쪽 카메라 추적</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="39"/>
        <source>Stereo Each Frame</source>
        <translation>프레임별 스테레오 매칭</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="40"/>
        <source>Reference Direct</source>
        <translation>기준 프레임 직접 매칭</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="43"/>
        <source>How stereo correspondences are propagated through time.
Track Both (default): match stereo once at frame 1, then
track each camera temporally — fastest, one stereo solve.
Stereo Each Frame: re-match stereo at every frame — robust
when temporal tracking drifts, slower.
Reference Direct: match every frame directly to frame 1 in
both cameras — no drift accumulation, small motions only.</source>
        <translation>스테레오 대응을 시간에 따라 전파하는 방식.
양쪽 카메라 추적(기본): 프레임 1에서 한 번만 스테레오 매칭 후 각 카메라에서 시간 추적 — 가장 빠르고 스테레오 풀이는 한 번.
프레임별 스테레오 매칭: 매 프레임 스테레오를 다시 매칭 — 시간 추적이 드리프트할 때 강건하지만 느림.
기준 프레임 직접 매칭: 두 카메라 모두 매 프레임을 프레임 1과 직접 매칭 — 드리프트가 쌓이지 않으며 작은 운동에만 적합.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="52"/>
        <source>Strategy</source>
        <translation>전략</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="59"/>
        <source>1 = single global pass (fastest), 3 = default, 5+ = diminishing returns</source>
        <translation>1 = 단일 패스(가장 빠름), 3 = 기본값, 5 이상은 수익 감소</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="61"/>
        <source>AL-DIC Iterations</source>
        <translation>AL-DIC 반복 횟수</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="63"/>
        <source>Only affects AL-DIC solver. Ignored by Local DIC.</source>
        <translation>AL-DIC 솔버에만 적용됩니다. Local DIC에서는 무시됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="69"/>
        <source>Parallel camera tracking</source>
        <translation>병렬 카메라 추적</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="72"/>
        <source>Track both cameras concurrently — modest speedup (the solver already uses all cores), doubles peak memory</source>
        <translation>양쪽 카메라를 동시에 추적 — 속도 향상은 제한적(솔버가 이미 모든 코어 사용), 최대 메모리 2배</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="79"/>
        <source>Auto-expand FFT search on clipped peaks</source>
        <translation>FFT 피크가 잘리면 검색 영역 자동 확장</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="83"/>
        <source>When the temporal FFT integer peak lands on the search-region
boundary, retry with a larger region (engine default on).
Disable for strictly bounded runtimes; then Temporal Search
must cover the largest per-frame motion by itself.</source>
        <translation>시간축 FFT 정수 피크가 검색 영역 경계에 걸리면
더 큰 영역으로 재시도합니다(엔진 기본값 켬).
실행 시간을 엄격히 제한하려면 끄십시오. 이 경우 '시간 검색'이
가장 큰 프레임 간 이동을 스스로 감당해야 합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="92"/>
        <source>Result checks</source>
        <translation>결과 검사</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="100"/>
        <source>Tracking check: every tracked point must still look like its
reference-frame subset (correlation mismatch, 0 = perfect, 4 = worst).
Points below 60 % of this value always pass; points up to it
pass when their neighbours agree; the rest are dropped as
failed tracks. Default 1.0 (correlation 0.5). Raise it (e.g.
1.5) for very large strains, lower it for stricter results;
0 turns the check off.</source>
        <translation>추적 검사: 추적한 각 점은 기준 프레임의 서브셋과
여전히 비슷해야 합니다(상관 불일치, 0 = 완벽, 4 = 최악).
이 값의 60% 미만인 점은 항상 통과하고, 이 값까지의 점은
이웃과 일치할 때 통과하며, 나머지는 추적 실패로 제거됩니다.
기본값 1.0(상관 0.5). 매우 큰 변형률에는 높이고(예: 1.5),
더 엄격한 결과를 원하면 낮추세요.
0이면 검사를 끕니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="109"/>
        <source>Tracking check</source>
        <translation>추적 검사</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="114"/>
        <source>Stereo check: a left/right match is kept only if its
correlation mismatch is at most this value. Default 0.6
(correlation 0.7); 0 turns the check off.</source>
        <translation>스테레오 검사: 좌우 매칭은 상관 불일치가
이 값 이하일 때만 유지됩니다. 기본값 0.6
(상관 0.7). 0이면 검사를 끕니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="119"/>
        <source>Stereo check</source>
        <translation>스테레오 검사</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="124"/>
        <source>Weak-match check: a left/right match whose correlation mismatch
is above the Stereo check but at most this value is kept when
its 3D point lies on the surface of the stronger matches around
it. Default 1.0; 0 keeps only the Stereo check.</source>
        <translation>약한 매칭 검사: 상관 불일치가 스테레오 검사보다 크지만 이 값 이하인
좌우 매칭은, 그 3D 점이 주변의 더 강한 매칭이 이루는 표면 위에 있으면 유지합니다.
기본값 1.0; 0이면 스테레오 검사만 사용합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="130"/>
        <source>Weak-match check</source>
        <translation>약한 매칭 검사</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="135"/>
        <source>Epipolar limit: a left/right match must lie within this many
pixels of the line the calibration predicts. Default 2 px;
raise it only for a poor calibration; 0 turns the check off.</source>
        <translation>에피폴라 한계: 좌우 매칭 점은 캘리브레이션이 예측한 선에서
이 픽셀 수 이내에 있어야 합니다. 기본값 2 px.
캘리브레이션이 나쁠 때만 높이세요. 0이면 검사를 끕니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="141"/>
        <source>Epipolar limit</source>
        <translation>에피폴라 한계</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/advanced_section.py" line="151"/>
        <source>off</source>
        <translation>끔</translation>
    </message>
</context>
<context>
    <name>AnimationTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="57"/>
        <source>Fields</source>
        <translation>필드</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="77"/>
        <source>Format</source>
        <translation>형식</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="84"/>
        <source>Frames per second</source>
        <translation>초당 프레임 수</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="91"/>
        <source>Frame step</source>
        <translation>프레임 간격</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="92"/>
        <source>Keep every Nth frame (1 = all)</source>
        <translation>N 프레임마다 1장 유지 (1 = 모두)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="99"/>
        <source>Resolution (long edge)</source>
        <translation>해상도(긴 변)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="119"/>
        <source>Include colorbar</source>
        <translation>컬러바 포함</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="123"/>
        <source>All fields side by side in one video</source>
        <translation>모든 필드를 한 동영상에 나란히</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="126"/>
        <source>Write one video per camera with every enabled field next to the
others, each with its own colorbar, instead of one video per field.</source>
        <translation>필드마다 동영상을 만드는 대신, 카메라마다 하나의 동영상에
활성화된 모든 필드를 각자의 컬러바와 함께 나란히 씁니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="131"/>
        <source>Show coordinate axes</source>
        <translation>좌표축 표시</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="134"/>
        <source>Draw the axes each field is reported in, lower left: displacement
in the left-camera frame (y down the image, z away from the camera),
strain in its strain frame (by default y up the image, z towards
the viewer). A dot means towards the viewer, a cross away.</source>
        <translation>각 필드의 좌표축을 왼쪽 아래에 그립니다: 변위는 왼쪽 카메라 좌표계
(y는 영상 아래쪽, z는 카메라에서 멀어지는 방향), 변형률은 해당 변형률
좌표계(기본값: y는 영상 위쪽, z는 관찰자 쪽).
점은 관찰자 쪽, 가위표는 관찰자에서 멀어지는 방향입니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="141"/>
        <source>Crop to the ROI</source>
        <translation>ROI로 자르기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="144"/>
        <source>Show only the region of interest and a small margin around it,
at full image resolution, instead of the whole camera image.</source>
        <translation>카메라 영상 전체 대신 관심 영역과 그 주변의 작은 여백만
원본 영상 해상도로 표시합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="151"/>
        <source>Background</source>
        <translation>배경</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="165"/>
        <source>Export Animation</source>
        <translation>애니메이션 내보내기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="176"/>
        <source>Load an image sequence first (open the project in the main window).</source>
        <translation>먼저 이미지 시퀀스를 불러오세요(메인 창에서 프로젝트를 여세요).</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="185"/>
        <source>GIF timing has 1/100 s steps: {0} fps will play at {1} fps. Choose MP4 for faster playback.</source>
        <translation>GIF의 프레임 간격은 1/100초 단위입니다: {0} fps는 {1} fps로 재생됩니다. 더 빠른 재생에는 MP4를 선택하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="205"/>
        <source>Choose an output folder first.</source>
        <translation>먼저 출력 폴더를 선택하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/animation_tab.py" line="209"/>
        <source>No fields enabled.</source>
        <translation>활성화된 필드가 없습니다.</translation>
    </message>
</context>
<context>
    <name>Application</name>
    <message>
        <location filename="../../gui/app.py" line="288"/>
        <source>pyALDIC-3D has hit an error</source>
        <translation>pyALDIC-3D에서 오류가 발생했습니다</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="289"/>
        <source>An unexpected error occurred. The application may not behave correctly from here on, so saving your project and restarting is recommended.</source>
        <translation>예기치 않은 오류가 발생했습니다. 이후 애플리케이션이 올바르게 동작하지 않을 수 있으므로 프로젝트를 저장하고 다시 시작하는 것이 좋습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="299"/>
        <source>Details were written to {0}</source>
        <translation>자세한 내용이 {0}에 기록되었습니다</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="348"/>
        <source>Preparing compute kernels in the background…</source>
        <translation>백그라운드에서 계산 커널을 준비하는 중…</translation>
    </message>
    <message>
        <location filename="../../gui/app.py" line="361"/>
        <source>Compute kernels ready ({0} s).</source>
        <translation>계산 커널 준비 완료({0}초).</translation>
    </message>
</context>
<context>
    <name>BackgroundRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="638"/>
        <source>Original (frame 1 background)</source>
        <translation>원형 (1번 프레임을 배경으로)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="639"/>
        <source>Deformed (current frame background)</source>
        <translation>변형 후 (현재 프레임을 배경으로)</translation>
    </message>
</context>
<context>
    <name>BoardFormMixin</name>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="52"/>
        <source>Chessboard</source>
        <translation>체스보드</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="53"/>
        <source>ChArUco</source>
        <translation>ChArUco</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="54"/>
        <source>Circle grid</source>
        <translation>도트 그리드</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="55"/>
        <source>Coded dot target (3 ring markers)</source>
        <translation>코드화 도트 타깃(링 마커 3개)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="57"/>
        <source>Type</source>
        <translation>유형</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="70"/>
        <source>Square size (mm)</source>
        <translation>정사각형 크기(mm)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="75"/>
        <source>Marker size (mm)</source>
        <translation>마커 크기(mm)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="80"/>
        <source>Dot pitch (mm)</source>
        <translation>도트 간격(mm)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="85"/>
        <source>Dot diameter (mm)</source>
        <translation>도트 지름(mm)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="89"/>
        <source>Asymmetric grid</source>
        <translation>비대칭 그리드</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="91"/>
        <source>Board printed with OpenCV &lt; 4.7</source>
        <translation>OpenCV &lt; 4.7로 인쇄한 보드</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="111"/>
        <source>Inner corners (columns x rows)</source>
        <translation>내부 코너 (열 × 행)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="113"/>
        <source>Squares (columns x rows)</source>
        <translation>정사각형 (열 × 행)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="115"/>
        <source>Dots (columns x rows)</source>
        <translation>도트 (열 × 행)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="124"/>
        <source>For a chessboard, count the INNER corners: a board of 10 x 8 squares has 9 x 7.</source>
        <translation>체스보드는 내부 코너를 세세요. 정사각형이 10 × 8개인 보드는 9 × 7입니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="128"/>
        <source>For ChArUco, count the SQUARES (not the inner corners), and check the marker size and the OpenCV &lt; 4.7 setting.</source>
        <translation>ChArUco는 정사각형을 세세요(내부 코너가 아님). 마커 크기와 'OpenCV &lt; 4.7' 설정도 확인하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="131"/>
        <source>For a dot grid, count the DOTS in one row and in one column.</source>
        <translation>도트 그리드는 한 행과 한 열의 도트 개수를 세세요.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="208"/>
        <source>The board was not found in any image.</source>
        <translation>어느 이미지에서도 보드를 찾지 못했습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="211"/>
        <source>The board was found in both images of only {0} of {1} pairs (the solve needs {2}).</source>
        <translation>양쪽 이미지 모두에서 보드를 찾은 쌍은 {1}쌍 중 {0}쌍뿐입니다(계산에는 {2}쌍이 필요합니다).</translation>
    </message>
</context>
<context>
    <name>CalibrationDialog</name>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="91"/>
        <source>Stereo Calibration</source>
        <translation>스테레오 캘리브레이션</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="131"/>
        <source>CALIBRATION IMAGE PAIRS</source>
        <translation>캘리브레이션 이미지 쌍</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="134"/>
        <source>Add left images…</source>
        <translation>왼쪽 이미지 추가…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="136"/>
        <source>Add right images…</source>
        <translation>오른쪽 이미지 추가…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="138"/>
        <source>Clear</source>
        <translation>지우기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="140"/>
        <source>Save detections…</source>
        <translation>검출 결과 저장…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="143"/>
        <source>Load detections…</source>
        <translation>검출 결과 불러오기…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="150"/>
        <source>No images loaded</source>
        <translation>이미지가 로드되지 않았습니다</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="158"/>
        <source>Left</source>
        <translation>왼쪽</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="159"/>
        <source>Right</source>
        <translation>오른쪽</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="160"/>
        <source>Points</source>
        <translation>점 수</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="161"/>
        <source>RMS L/R</source>
        <translation>RMS 좌/우</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="162"/>
        <source>Max E</source>
        <translation>최대 오차</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="163"/>
        <source>Status</source>
        <translation>상태</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="174"/>
        <source>SELECTED PAIR (L | R)</source>
        <translation>선택한 쌍(좌 | 우)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="175"/>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="315"/>
        <source>select a pair to preview detected points</source>
        <translation>쌍을 선택하면 검출 점을 미리 봅니다</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="182"/>
        <source>Click to enlarge the annotated detection</source>
        <translation>클릭하면 주석이 표시된 검출 결과를 확대합니다</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="186"/>
        <source>PER-PAIR REPROJECTION ERROR</source>
        <translation>쌍별 재투영 오차</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="191"/>
        <source>Reject threshold (px)</source>
        <translation>기각 임계값(px)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="200"/>
        <source>Recalibrate</source>
        <translation>재캘리브레이션</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="212"/>
        <source>CALIBRATION BOARD</source>
        <translation>캘리브레이션 보드</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="738"/>
        <source>Discard calibration?</source>
        <translation>캘리브레이션을 버릴까요?</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="739"/>
        <source>This calibration has not been saved. Close the dialog and discard it?</source>
        <translation>이 캘리브레이션은 아직 저장되지 않았습니다. 대화 상자를 닫고 버릴까요?</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="215"/>
        <source>Print board… (1:1 PDF)</source>
        <translation>보드 인쇄…(1:1 PDF)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="219"/>
        <source>SOLVER OPTIONS</source>
        <translation>솔버 옵션</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="220"/>
        <source>Jointly refine intrinsics (advanced)</source>
        <translation>내부 파라미터 공동 정밀화(고급)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="221"/>
        <source>Estimate tangential distortion p1/p2</source>
        <translation>접선 왜곡 p1/p2 추정</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="222"/>
        <source>Fix k3 = 0 (low-distortion lens)</source>
        <translation>k3 = 0 고정(저왜곡 렌즈)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="223"/>
        <source>Release-object method (printed boards)</source>
        <translation>Release-object 방법(인쇄 보드)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="224"/>
        <source>Dot eccentricity correction</source>
        <translation>도트 편심 보정</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="226"/>
        <source>Joint bundle adjustment (robust, uses mono views)</source>
        <translation>번들 조정(강건, 단안 뷰 활용)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="227"/>
        <source>Optimize board shape (printed boards)</source>
        <translation>보드 형상 최적화(인쇄 보드)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="242"/>
        <source>Calibrate</source>
        <translation>캘리브레이션</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="253"/>
        <source>RESULT</source>
        <translation>결과</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="254"/>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="409"/>
        <source>No calibration yet</source>
        <translation>아직 캘리브레이션 없음</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="259"/>
        <source>Verify with board images…</source>
        <translation>보드 이미지로 검증…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="271"/>
        <source>Accept &amp;&amp; Save…</source>
        <translation>적용 &amp;&amp; 저장…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="277"/>
        <source>Cancel</source>
        <translation>취소</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="289"/>
        <source>Choose {0} calibration images</source>
        <translation>{0} 캘리브레이션 이미지 선택</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="291"/>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="674"/>
        <source>Images (*.png *.tif *.tiff *.bmp *.jpg *.jpeg)</source>
        <translation>이미지 (*.png *.tif *.tiff *.bmp *.jpg *.jpeg)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="337"/>
        <source>{0} left / {1} right images</source>
        <translation>왼쪽 {0}장 / 오른쪽 {1}장</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="386"/>
        <source>Working… {0}</source>
        <translation>처리 중… {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="429"/>
        <source>Calibration failed: {0}</source>
        <translation>캘리브레이션 실패: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="461"/>
        <source>used</source>
        <translation>사용됨</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="395"/>
        <source>L: {0}</source>
        <translation>왼쪽: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="350"/>
        <source>Load the same number of left and right images, at least {0} pairs: the solve needs {0} usable pairs.</source>
        <translation>왼쪽과 오른쪽 이미지를 같은 수로, 최소 {0}쌍 불러오세요. 계산에는 사용 가능한 쌍이 {0}쌍 필요합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="397"/>
        <source>R: {0}</source>
        <translation>오른쪽: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="475"/>
        <source>Stereo RMS {0:.3f} px | epipolar {1:.3f} px</source>
        <translation>스테레오 RMS {0:.3f} px | 에피폴라 {1:.3f} px</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="478"/>
        <source>Baseline {0:.2f} mm | pairs {1}/{2}</source>
        <translation>기선 {0:.2f} mm | 쌍 {1}/{2}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="485"/>
        <source>Board distance from the left camera {0:.0f}-{1:.0f} mm</source>
        <translation>왼쪽 카메라에서 보드까지의 거리 {0:.0f}-{1:.0f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="488"/>
        <source>fx {0:.1f}  fy {1:.1f}  cx {2:.1f}  cy {3:.1f}</source>
        <translation>fx {0:.1f}  fy {1:.1f}  cx {2:.1f}  cy {3:.1f}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="491"/>
        <source>Coverage L {0:.0%} / R {1:.0%} | tilt {2:.0f}-{3:.0f}°</source>
        <translation>커버리지 좌 {0:.0%} / 우 {1:.0%} | 기울기 {2:.0f}-{3:.0f}°</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="500"/>
        <source>Bundle adjustment: RMS {0:.3f} -&gt; {1:.3f} px ({2:.0f} mono views)</source>
        <translation>번들 조정: RMS {0:.3f} -&gt; {1:.3f} px(단안 뷰 {2:.0f}개)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="506"/>
        <source>Board flatness: z-range {0:.3f} mm</source>
        <translation>보드 평탄도: z 범위 {0:.3f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="509"/>
        <source>Warning: {0}</source>
        <translation>경고: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="647"/>
        <source>Save board PDF</source>
        <translation>보드 PDF 저장</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="649"/>
        <source>PDF (*.pdf)</source>
        <translation>PDF (*.pdf)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="660"/>
        <source>Board PDF written: {0}</source>
        <translation>보드 PDF 저장됨: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="676"/>
        <source>Choose LEFT verification image</source>
        <translation>왼쪽 검증 이미지 선택</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="681"/>
        <source>Choose RIGHT verification image</source>
        <translation>오른쪽 검증 이미지 선택</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="690"/>
        <source>Verification failed: {0}</source>
        <translation>검증 실패: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="696"/>
        <source>Verify: pitch {0:.4f} mm vs {1:g} mm — scale error {2:.3%}, plane RMS {3:.4f} mm</source>
        <translation>검증: 간격 {0:.4f} mm 대 {1:g} mm — 스케일 오차 {2:.3%}, 평면 RMS {3:.4f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="710"/>
        <source>Save calibration as</source>
        <translation>캘리브레이션 저장</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_dialog.py" line="712"/>
        <source>OpenCV YAML (*.yml *.yaml *.xml)</source>
        <translation>OpenCV YAML (*.yml *.yaml *.xml)</translation>
    </message>
</context>
<context>
    <name>CalibrationFindings</name>
    <message>
        <location filename="../../gui/calibration_findings.py" line="49"/>
        <source>Camera {0}: the board reached {1:.0%} of the image-corner radius. Beyond it the lens model is a guess: two equally good fits differ by up to {2:.2f} px there. Add views with the board near the image corners, keep the region of interest inside the covered area, or fix k3 for a low-distortion lens.</source>
        <translation>카메라 {0}: 보드가 이미지 모서리 반경의 {1:.0%}까지만 닿았습니다. 그 바깥의 렌즈 모델은 추측입니다. 똑같이 좋은 두 피팅이 그곳에서 최대 {2:.2f} px 차이 납니다. 이미지 모서리 근처에 보드를 둔 뷰를 추가하거나, 관심 영역을 덮인 범위 안에 두거나, 저왜곡 렌즈라면 k3를 고정하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="57"/>
        <source>Camera {0}: the board reached {1:.0%} of the image-corner radius; the lens model is fitted only inside that radius.</source>
        <translation>카메라 {0}: 보드가 이미지 모서리 반경의 {1:.0%}까지 닿았습니다. 렌즈 모델은 이 반경 안쪽에서만 피팅됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="40"/>
        <source>Camera {0}: the board reached {1:.0%} of the image-corner radius. Beyond it the lens model is a guess: two equally good fits differ by up to {2:.2f} px there. With k3 fixed, the corners are right only if the lens has no k3 distortion: add views with the board near the image corners, or keep the region of interest inside the covered area.</source>
        <translation>카메라 {0}: 보드가 이미지 모서리 반경의 {1:.0%}까지만 닿았습니다. 그 바깥의 렌즈 모델은 추측입니다. 똑같이 좋은 두 피팅이 그곳에서 최대 {2:.2f} px 차이 납니다. k3를 고정하면 렌즈에 k3 왜곡이 없을 때만 모서리가 정확합니다. 이미지 모서리 근처에 보드를 둔 뷰를 추가하거나 관심 영역을 덮인 범위 안에 두세요.</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="63"/>
        <source>Camera {0}: the residuals follow a pattern the lens model does not explain (binned excess {1:.1f}, fitted field {2:.1f} × noise; about 1 when the model fits), although the board shape is already optimised. A lens the model cannot describe, a board that bends differently from view to view, or detector bias can cause this.</source>
        <translation>카메라 {0}: 보드 형상을 이미 최적화했는데도 잔차에 렌즈 모델이 설명하지 못하는 패턴이 있습니다(구간 초과 {1:.1f}, 적합 장 {2:.1f} × 노이즈, 모델이 맞으면 약 1). 모델이 표현할 수 없는 렌즈, 뷰마다 다르게 휘는 보드 또는 검출 편향이 원인일 수 있습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="72"/>
        <source>Camera {0}: the residuals follow a pattern the lens model does not explain (binned excess {1:.1f}, fitted field {2:.1f} × noise; about 1 when the model fits). Often the board is the cause (not flat, or its points not exactly where the board description puts them): tick Joint bundle adjustment and Optimize board shape. A lens the model cannot describe or detector bias can also cause this.</source>
        <translation>카메라 {0}: 잔차에 렌즈 모델이 설명하지 못하는 패턴이 있습니다(구간 초과 {1:.1f}, 적합 장 {2:.1f} × 노이즈, 모델이 맞으면 약 1). 원인은 보드인 경우가 많습니다(평평하지 않거나 점이 보드 설명과 정확히 같은 위치에 있지 않음). '번들 조정'과 '보드 형상 최적화'를 선택하세요. 모델이 표현할 수 없는 렌즈나 검출 편향도 원인일 수 있습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="82"/>
        <source>Camera {0}: the extrapolation check was skipped (too few usable views).</source>
        <translation>카메라 {0}: 외삽 검사를 건너뛰었습니다(사용 가능한 뷰가 너무 적음).</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="88"/>
        <source>Camera {0}: the lens-model check was skipped: the points fill only {1} image cells.</source>
        <translation>카메라 {0}: 렌즈 모델 검사를 건너뛰었습니다. 점이 {1}개의 이미지 셀에만 있습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/calibration_findings.py" line="103"/>
        <source>Warning: {0}</source>
        <translation>경고: {0}</translation>
    </message>
</context>
<context>
    <name>CalibrationSection3D</name>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="52"/>
        <source>Calibrate from images…</source>
        <translation>이미지에서 캘리브레이션…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="56"/>
        <source>Run the built-in stereo calibrator on your target photos
(checkerboard / ChArUco / dot grid). Writes an opencv_yaml
file and loads it — the recommended path when you have
calibration images.</source>
        <translation>대상 사진(체커보드 / ChArUco / 도트 그리드)에 내장 스테레오 보정기를 실행합니다.
opencv_yaml 파일을 작성하고 불러옵니다 — 보정 이미지가 있을 때 권장되는 방법입니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="67"/>
        <source>Format</source>
        <translation>형식</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="76"/>
        <source>File format of the calibration to import. Default opencv_yaml
(written by the built-in calibrator). Pick the format matching
your source: dice (DICe XML), matchid (MatchID .caldat),
opencorr (OpenCorr CSV), mmc (MultiDIC/MMC .mat), matlabcv
(MATLAB stereoParams .mat).</source>
        <translation>가져올 보정 파일 형식. 기본값 opencv_yaml(내장 보정기가 쓰는 형식).
소스에 맞게 선택하세요: dice(DICe XML), matchid(MatchID .caldat),
opencorr(OpenCorr CSV), mmc(MultiDIC/MMC .mat), matlabcv(MATLAB stereoParams .mat).</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="87"/>
        <source>Import calibration…</source>
        <translation>보정 가져오기…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="90"/>
        <source>Load an existing stereo calibration file in the selected
Format. The status line below shows fx / fy and the baseline
as a sanity check.</source>
        <translation>선택한 형식으로 기존 스테레오 보정 파일을 불러옵니다.
아래 상태 줄에 fx / fy와 기선이 표시되어 타당성 점검에 사용됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="98"/>
        <source>Manual parameters…</source>
        <translation>파라미터 수동 입력…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="101"/>
        <source>Type intrinsics and extrinsics by hand (fx, fy, cx, cy,
distortion, R, T) — the fallback when no calibration file
exists. Writes an opencv_yaml file and loads it.</source>
        <translation>내부/외부 매개변수(fx, fy, cx, cy, 왜곡, R, T)를 직접 입력합니다
— 보정 파일이 없을 때의 대안입니다. opencv_yaml 파일을 작성하고 불러옵니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="109"/>
        <source>No calibration loaded</source>
        <translation>보정이 로드되지 않았습니다</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="153"/>
        <source>Choose calibration file</source>
        <translation>보정 파일 선택</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="155"/>
        <source>Calibration files (*.xml *.yaml *.yml *.mat *.csv *.txt *.caldat)</source>
        <translation>보정 파일 (*.xml *.yaml *.yml *.mat *.csv *.txt *.caldat)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="181"/>
        <source>Error: {0}</source>
        <translation>오류: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="189"/>
        <source>{0}
fx {1:.0f}  fy {2:.0f}  |  baseline {3:.1f} mm</source>
        <translation>{0}
fx {1:.0f}  fy {2:.0f}  |  기선 {3:.1f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/calibration_section.py" line="195"/>
        <source>calibration loaded: baseline {0:.1f} mm</source>
        <translation>캘리브레이션을 불러왔습니다: 기준선 {0:.1f} mm</translation>
    </message>
</context>
<context>
    <name>CameraDropZone</name>
    <message>
        <location filename="../../gui/widgets/camera_drop_zone.py" line="76"/>
        <source>{0} frames</source>
        <translation>{0} 프레임</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/camera_drop_zone.py" line="103"/>
        <source>Click to pick this camera&apos;s image folder, or drag the folder here. Both cameras need the same number of frames.</source>
        <translation>클릭하여 이 카메라의 이미지 폴더를 선택하거나 폴더를 여기로 끌어다 놓으세요. 두 카메라의 프레임 수는 같아야 합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/camera_drop_zone.py" line="114"/>
        <source>Select image folder</source>
        <translation>이미지 폴더 선택</translation>
    </message>
</context>
<context>
    <name>CameraRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="606"/>
        <source>Camera</source>
        <translation>카메라</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="610"/>
        <source>Left</source>
        <translation>왼쪽</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="611"/>
        <source>Right</source>
        <translation>오른쪽</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="612"/>
        <source>Left + Right</source>
        <translation>왼쪽 + 오른쪽</translation>
    </message>
</context>
<context>
    <name>CanvasArea3D</name>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="93"/>
        <source>Fit</source>
        <translation>맞춤</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="96"/>
        <source>Fit the image to the viewport (Ctrl+0)</source>
        <translation>이미지를 뷰포트에 맞춤 (Ctrl+0)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="103"/>
        <source>Current zoom — click to reset to 100% (1:1 pixels).
Wheel: zoom · Right/middle drag: pan · Space: pan mode</source>
        <translation>현재 확대율 — 클릭하면 100%(1:1 픽셀)로 재설정됩니다.
휠: 확대/축소 · 오른쪽/가운데 드래그: 이동 · 스페이스: 이동 모드</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="110"/>
        <source>Zoom in (Ctrl+=)</source>
        <translation>확대 (Ctrl+=)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="114"/>
        <source>Zoom out (Ctrl+-)</source>
        <translation>축소 (Ctrl+-)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="135"/>
        <source>Show Grid</source>
        <translation>격자 표시</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="138"/>
        <source>Show the computational mesh preview on the reference view
(left camera, frame 1). Rebuilt live from the current Subset
Step / refinement settings — what you see is the run&apos;s mesh.
Default on; turn off to declutter the canvas.</source>
        <translation>기준 뷰(왼쪽 카메라, 프레임 1)에 계산 메시 미리보기를 표시합니다.
현재 서브셋 간격/세분화 설정으로 실시간 재구성되며, 보이는 그대로 실행에 사용됩니다.
기본 켜짐. 캔버스를 깔끔하게 하려면 끄세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="151"/>
        <source>Hovering a mesh node shows its correlation subset window
(the Subset Size box). Needs Show Grid. Use it to judge
whether the subset spans enough speckle texture.</source>
        <translation>메시 노드 위에 마우스를 올리면 해당 상관 서브셋 창(서브셋 크기 상자)이 표시됩니다.
'그리드 표시'가 필요합니다. 서브셋이 충분한 스페클 텍스처를 포함하는지 판단하는 데 사용하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="164"/>
        <source>Switch the canvas to the reconstructed 3D surface (colored by
the selected field, with the camera frusta). Uncheck to return
to the 2D image view. Requires results.</source>
        <translation>캔버스를 재구성된 3D 표면으로 전환합니다(선택한 필드로 색상 표시, 카메라 절두체 포함).
체크를 해제하면 2D 이미지 뷰로 돌아갑니다. 결과가 필요합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="148"/>
        <source>Show Subset</source>
        <translation>서브셋 표시</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="122"/>
        <source>Show ROI</source>
        <translation>ROI 표시</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="125"/>
        <source>Show the drawn region of interest (blue) and refinement zones
on the reference view (left camera, frame 1). Turned off when
an analysis finishes so the results are not tinted; drawing
with an ROI or brush tool turns it back on.</source>
        <translation>기준 뷰(왼쪽 카메라, 프레임 1)에 그린 관심 영역(파란색)과
세분화 영역을 표시합니다. 분석이 끝나면 결과에 색이
겹치지 않도록 자동으로 꺼지고, ROI 도구나 브러시로
그리면 다시 켜집니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="161"/>
        <source>3D View</source>
        <translation>3D 보기</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="351"/>
        <source>Load images before importing an ROI mask</source>
        <translation>ROI 마스크를 가져오기 전에 이미지를 불러오세요</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="356"/>
        <source>Could not import the mask: {0}</source>
        <translation>마스크를 가져올 수 없습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="359"/>
        <source>ROI mask imported from {0}</source>
        <translation>{0}에서 ROI 마스크를 가져왔습니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="364"/>
        <source>No ROI mask to save — draw one first</source>
        <translation>저장할 ROI 마스크가 없습니다 — 먼저 그리세요</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="372"/>
        <source>Save Mask</source>
        <translation>마스크 저장</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="372"/>
        <source>PNG image (*.png)</source>
        <translation>PNG 이미지 (*.png)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="379"/>
        <source>Could not save the mask: {0}</source>
        <translation>마스크를 저장할 수 없습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="382"/>
        <source>ROI mask saved to {0}</source>
        <translation>ROI 마스크를 {0}에 저장했습니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_area.py" line="584"/>
        <source>Analysis produced no valid points — nothing to display. See the log.</source>
        <translation>분석에서 유효한 점이 없습니다 — 표시할 내용이 없습니다. 로그를 확인하십시오.</translation>
    </message>
</context>
<context>
    <name>CanvasRenderMixin</name>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="68"/>
        <source>Could not map the ROI into the right camera: {0}</source>
        <translation>ROI를 오른쪽 카메라로 옮길 수 없습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="207"/>
        <source>3D view — run an analysis to see the reconstructed surface.</source>
        <translation>3D 보기 — 분석을 실행하면 재구성된 표면이 표시됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="214"/>
        <source>Selected field is not available.</source>
        <translation>선택한 필드를 사용할 수 없습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_render.py" line="405"/>
        <source>Could not draw the overlay: {0}</source>
        <translation>오버레이를 그릴 수 없습니다: {0}</translation>
    </message>
</context>
<context>
    <name>CanvasToolsMixin</name>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="55"/>
        <source>Starting points cleared</source>
        <translation>시드점을 지웠습니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="81"/>
        <source>Starting points are placed on the LEFT camera, frame 1 — switch there to add a point</source>
        <translation>시드점은 왼쪽 카메라 1번 프레임에 배치합니다 — 해당 화면으로 전환한 뒤 추가하세요</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="92"/>
        <source>Starting point {0} placed at ({1}, {2})</source>
        <translation>시드점 {0}을(를) ({1}, {2})에 배치했습니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="112"/>
        <source>Starting point removed at ({0}, {1})</source>
        <translation>({0}, {1})의 시드점을 제거했습니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="170"/>
        <source>Fit</source>
        <translation>맞춤</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="172"/>
        <source>Zoom to 100%</source>
        <translation>100%로 확대</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="175"/>
        <source>Copy image to clipboard</source>
        <translation>이미지를 클립보드로 복사</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="178"/>
        <source>Clear ROI</source>
        <translation>ROI 지우기</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="181"/>
        <source>Clear seed points</source>
        <translation>시드점 지우기</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="191"/>
        <source>Canvas image copied to the clipboard</source>
        <translation>캔버스 이미지를 클립보드에 복사했습니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/canvas_tools.py" line="206"/>
        <source>1. Drop the left/right camera folders in the sidebar
2. Calibrate or import calibration
3. Draw the ROI and Run</source>
        <translation>1. 사이드바에 왼쪽/오른쪽 카메라 폴더를 끌어다 놓기
2. 보정하거나 보정 가져오기
3. ROI를 그리고 실행</translation>
    </message>
</context>
<context>
    <name>ConfigOverlay3D</name>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="39"/>
        <source>Mode</source>
        <translation>모드</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="40"/>
        <source>Solver</source>
        <translation>솔버</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="41"/>
        <source>Init</source>
        <translation>초기 추정</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="42"/>
        <source>Subset</source>
        <translation>서브셋</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="79"/>
        <source>AL-DIC ({0} iter)</source>
        <translation>AL-DIC({0}회 반복)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="94"/>
        <source>FFT (no starting point)</source>
        <translation>FFT(시드점 없음)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="81"/>
        <source>Local DIC</source>
        <translation>Local DIC</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="84"/>
        <source>Starting Point</source>
        <translation>시드점</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="85"/>
        <source>Previous frame</source>
        <translation>이전 프레임</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="86"/>
        <location filename="../../gui/widgets/config_overlay.py" line="96"/>
        <source>FFT</source>
        <translation>FFT</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="75"/>
        <source>Accumulative</source>
        <translation>누적형</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/config_overlay.py" line="75"/>
        <source>Incremental</source>
        <translation>증분형</translation>
    </message>
</context>
<context>
    <name>ConsoleLog3D</name>
    <message>
        <location filename="../../gui/widgets/console_log3d.py" line="41"/>
        <source>Copy all</source>
        <translation>모두 복사</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/console_log3d.py" line="44"/>
        <source>Save log to file…</source>
        <translation>로그를 파일로 저장…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/console_log3d.py" line="46"/>
        <source>Clear</source>
        <translation>지우기</translation>
    </message>
</context>
<context>
    <name>DataTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="50"/>
        <source>Format</source>
        <translation>형식</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="52"/>
        <source>NumPy archive (.npz)</source>
        <translation>NumPy 아카이브 (.npz)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="54"/>
        <source>MATLAB (.mat)</source>
        <translation>MATLAB (.mat)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="56"/>
        <source>CSV (one file per frame)</source>
        <translation>CSV(프레임당 파일 1개)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="57"/>
        <source>PLY point clouds (per frame)</source>
        <translation>PLY 점군(프레임별)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="58"/>
        <source>VTU mesh series (ParaView)</source>
        <translation>VTU 메시 시퀀스(ParaView)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="61"/>
        <source>✓ Parameters file (JSON) always exported</source>
        <translation>✓ 매개변수 파일(JSON)은 항상 내보내집니다</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="68"/>
        <source>Displacement</source>
        <translation>변위</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="72"/>
        <source>Strain</source>
        <translation>변형률</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="79"/>
        <source>3D points, reprojection error, and source flags are always exported.</source>
        <translation>3D 점, 재투영 오차, 소스 플래그는 항상 내보내집니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="88"/>
        <source>Export Data</source>
        <translation>데이터 내보내기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="105"/>
        <source>Select:</source>
        <translation>선택:</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="108"/>
        <source>All</source>
        <translation>모두 선택</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="109"/>
        <source>None</source>
        <translation>모두 해제</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="158"/>
        <source>Choose an output folder first.</source>
        <translation>먼저 출력 폴더를 선택하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="189"/>
        <source>Wrote: {0}</source>
        <translation>기록됨: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/data_tab.py" line="193"/>
        <source>Export cancelled — kept: {0}</source>
        <translation>내보내기 취소됨 — 유지: {0}</translation>
    </message>
</context>
<context>
    <name>DetectionFilesMixin</name>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="263"/>
        <source>Save detections</source>
        <translation>검출 결과 저장</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="265"/>
        <location filename="../../gui/dialogs/calibration_support.py" line="295"/>
        <source>NumPy detections (*.npz)</source>
        <translation>NumPy 검출 결과 (*.npz)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="279"/>
        <source>Detections saved: {0}</source>
        <translation>검출 결과 저장됨: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="293"/>
        <source>Load detections</source>
        <translation>검출 결과 불러오기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="317"/>
        <source>Loaded {0} detection pairs — Recalibrate re-solves without re-detecting</source>
        <translation>검출 결과 {0}쌍을 불러왔습니다 — 재캘리브레이션으로 재검출 없이 다시 풉니다</translation>
    </message>
</context>
<context>
    <name>DetectionZoomDialog</name>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="331"/>
        <source>Detection preview — pair {0}</source>
        <translation>검출 미리보기 — 쌍 {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="340"/>
        <source>Wheel: zoom · Right/middle drag: pan</source>
        <translation>휠: 확대/축소 · 오른쪽/가운데 버튼 드래그: 이동</translation>
    </message>
</context>
<context>
    <name>ExportDialog</name>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="145"/>
        <source>Export Results</source>
        <translation>결과 내보내기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="152"/>
        <source>OUTPUT FOLDER</source>
        <translation>출력 폴더</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="155"/>
        <source>Select output folder…</source>
        <translation>출력 폴더 선택…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="157"/>
        <source>Browse…</source>
        <translation>찾아보기…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="158"/>
        <source>Choose the folder all exports are written into</source>
        <translation>모든 내보내기가 저장될 폴더를 선택합니다</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="161"/>
        <source>Open Folder</source>
        <translation>폴더 열기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="162"/>
        <source>Open the output folder in the file explorer</source>
        <translation>출력 폴더를 파일 탐색기에서 엽니다</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="174"/>
        <source>Data</source>
        <translation>데이터</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="175"/>
        <source>Images</source>
        <translation>이미지</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="176"/>
        <source>Animation</source>
        <translation>애니메이션</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="177"/>
        <source>Preview &amp; Colorbar</source>
        <translation>미리보기 및 컬러바</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="178"/>
        <source>3D View</source>
        <translation>3D 보기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="182"/>
        <source>Numeric results: field-selective NPZ / MAT / CSV tables plus PLY / VTU meshes for external tools.</source>
        <translation>수치 결과: 필드를 선택할 수 있는 NPZ / MAT / CSV 테이블과 외부 도구용 PLY / VTU 메시.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="186"/>
        <source>Rendered per-camera field overlays as PNG images, one per frame, using the Preview &amp; Colorbar style.</source>
        <translation>카메라별 필드 오버레이를 프레임당 한 장의 PNG 이미지로 렌더링합니다('미리보기와 컬러바' 스타일 사용).</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="190"/>
        <source>GIF / MP4 animations of the field overlay across frames, using the Preview &amp; Colorbar style.</source>
        <translation>프레임 전반의 필드 오버레이 GIF / MP4 애니메이션('미리보기와 컬러바' 스타일 사용).</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="194"/>
        <source>WYSIWYG style source: the colorbar and margins configured here are used by every Images / Animation export.</source>
        <translation>WYSIWYG 스타일 소스: 여기서 설정한 컬러바와 여백이 모든 이미지/애니메이션 내보내기에 사용됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="484"/>
        <source>Export Running</source>
        <translation>내보내기 진행 중</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="485"/>
        <source>An export is still running — cancel it and close?</source>
        <translation>내보내기가 아직 실행 중입니다 — 취소하고 닫을까요?</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="488"/>
        <source>Yes</source>
        <translation>예</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="489"/>
        <source>No</source>
        <translation>아니요</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="521"/>
        <source>Folder does not exist: {0}</source>
        <translation>폴더가 존재하지 않습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="210"/>
        <source>Close</source>
        <translation>닫기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="198"/>
        <source>Offscreen renders of the 3D surface as images, a deforming animation or a turntable, from your current 3D view.</source>
        <translation>현재 3D 뷰의 시점으로 3D 표면을 오프스크린 렌더링하여 이미지, 변형 애니메이션 또는 턴테이블로 내보냅니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_dialog.py" line="508"/>
        <source>Choose output folder</source>
        <translation>출력 폴더 선택</translation>
    </message>
</context>
<context>
    <name>ExportTabBase</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="250"/>
        <source>Cancelling…</source>
        <translation>취소하는 중…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="287"/>
        <source>Export cancelled — {0} file(s) kept</source>
        <translation>내보내기 취소됨 — 파일 {0}개 유지</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="289"/>
        <source>(the unfinished animation was deleted)</source>
        <translation>(완료되지 않은 애니메이션은 삭제되었습니다)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="296"/>
        <source>Nothing was written: no data to draw for {0}.</source>
        <translation>아무것도 기록되지 않았습니다: {0}에 그릴 데이터가 없습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="299"/>
        <source>Nothing was written — the export produced no files.</source>
        <translation>아무것도 기록되지 않았습니다 — 내보내기에서 파일이 생성되지 않았습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="307"/>
        <source>{0} frame(s) had no data to draw ({1})</source>
        <translation>{0}개 프레임에 그릴 데이터가 없었습니다({1})</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="313"/>
        <source>no data for {0}</source>
        <translation>{0} 데이터 없음</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="317"/>
        <source>the right-camera ROI could not be derived; the tracked area was used</source>
        <translation>오른쪽 카메라의 ROI를 도출할 수 없어 추적 영역을 사용했습니다</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="278"/>
        <source>Error: {0}</source>
        <translation>오류: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="282"/>
        <source>Wrote {0} file(s)</source>
        <translation>파일 {0}개를 썼습니다</translation>
    </message>
</context>
<context>
    <name>ExportTabs</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="625"/>
        <source>Full resolution</source>
        <translation>전체 해상도</translation>
    </message>
</context>
<context>
    <name>FieldRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="420"/>
        <source>Auto</source>
        <translation>자동</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="421"/>
        <source>Auto range</source>
        <translation>자동 범위</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="436"/>
        <source>Opacity</source>
        <translation>불투명도</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="437"/>
        <source>Field opacity (0 = transparent, 1 = fully opaque)</source>
        <translation>필드 불투명도 (0 = 투명, 1 = 완전 불투명)</translation>
    </message>
</context>
<context>
    <name>FieldSelector3D</name>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="47"/>
        <source>DISPLACEMENT</source>
        <translation>변위</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="69"/>
        <source>U — world-frame displacement along X (left camera&apos;s +X, image right), in mm</source>
        <translation>U — 월드 좌표계 X 방향 변위(왼쪽 카메라의 +X, 이미지 오른쪽), 단위 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="72"/>
        <source>V — world-frame displacement along Y (left camera&apos;s +Y, image down), in mm</source>
        <translation>V — 월드 좌표계 Y 방향 변위(왼쪽 카메라의 +Y, 이미지 아래쪽), 단위 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="75"/>
        <source>W — world-frame displacement along Z (left camera&apos;s optical axis, toward the scene): out-of-plane motion, in mm</source>
        <translation>W — 월드 좌표계 Z 방향 변위(왼쪽 카메라 광축, 장면 방향): 면외 운동, 단위 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="78"/>
        <source>|D| — displacement magnitude √(U²+V²+W²), in mm</source>
        <translation>|D| — 변위 크기 √(U²+V²+W²), 단위 mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="80"/>
        <location filename="../../gui/widgets/field_selector.py" line="107"/>
        <source>Velocity — per-node speed |D(k) − D(k−1)| × frame rate, in the display unit per second. Depends on the frame rate set in the UNITS section; frame 1 has no predecessor (empty).</source>
        <translation>속도 — 노드별 속력 |D(k) − D(k−1)| × 프레임 속도. 표시 단위/초로 표시됩니다. UNITS 섹션의 프레임 속도 설정에 따라 달라지며, 프레임 1은 이전 프레임이 없습니다(비어 있음).</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/field_selector.py" line="103"/>
        <source>Run an analysis first — velocity needs results.</source>
        <translation>먼저 분석을 실행하세요 — 속도장에는 결과가 필요합니다.</translation>
    </message>
</context>
<context>
    <name>FrameMasksSection3D</name>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="65"/>
        <source>Per-frame masks</source>
        <translation>프레임별 마스크</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="69"/>
        <source>Optional: one mask image per frame (non-zero = valid), for
specimens whose valid region changes, e.g. a crack or a
boundary that moves. Without them the ROI of frame 1 is used
for every frame.</source>
        <translation>선택 사항: 프레임마다 마스크 이미지 한 장(0이 아닌 값 = 유효).
균열이나 움직이는 경계처럼 유효 영역이 바뀌는
시편에 사용합니다. 없으면 모든 프레임에
프레임 1의 ROI를 사용합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="83"/>
        <source>Import…</source>
        <translation>가져오기…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="84"/>
        <source>Choose the folder holding this camera&apos;s mask images</source>
        <translation>이 카메라의 마스크 이미지가 있는 폴더를 선택합니다</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="87"/>
        <source>Clear</source>
        <translation>지우기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="97"/>
        <source>Left</source>
        <translation>왼쪽</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="97"/>
        <source>Right</source>
        <translation>오른쪽</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="104"/>
        <source>{0}: {1} masks</source>
        <translation>{0}: 마스크 {1}개</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="106"/>
        <source>{0}: none</source>
        <translation>{0}: 없음</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="114"/>
        <source>Choose the mask folder</source>
        <translation>마스크 폴더 선택</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="128"/>
        <source>Masks not imported for the {0} camera: {1}</source>
        <translation>{0} 카메라 마스크를 가져오지 않았습니다: {1}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_masks_section.py" line="142"/>
        <source>{0} camera: {1} per-frame masks from {2}</source>
        <translation>{0} 카메라: {2}에서 프레임별 마스크 {1}개</translation>
    </message>
</context>
<context>
    <name>FrameNavigator3D</name>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="45"/>
        <source>Previous frame (←)</source>
        <translation>이전 프레임 (←)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="52"/>
        <location filename="../../gui/widgets/frame_navigator.py" line="160"/>
        <source>Play animation (Space)</source>
        <translation>애니메이션 재생 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="59"/>
        <source>Next frame (→)</source>
        <translation>다음 프레임 (→)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="68"/>
        <source>Playback speed (frames per second). Default 2 fps.</source>
        <translation>재생 속도(초당 프레임). 기본 2 fps.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="153"/>
        <source>Pause animation (Space)</source>
        <translation>애니메이션 일시정지 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="175"/>
        <source>FRAME {0}/{1}</source>
        <translation>프레임 {0}/{1}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/frame_navigator.py" line="177"/>
        <source>FRAME 0/0</source>
        <translation>프레임 0/0</translation>
    </message>
</context>
<context>
    <name>FrameRangeRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="656"/>
        <source>All frames</source>
        <translation>모든 프레임</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="660"/>
        <source>From frame</source>
        <translation>시작 프레임</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="670"/>
        <source>to</source>
        <translation>~</translation>
    </message>
</context>
<context>
    <name>ImageCanvas3D</name>
    <message>
        <location filename="../../gui/widgets/image_view.py" line="763"/>
        <source>The three points are nearly in a line — spread them around the edge</source>
        <translation>세 점이 거의 일직선입니다 — 원 둘레에 고르게 찍으세요</translation>
    </message>
</context>
<context>
    <name>ImagesTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="55"/>
        <source>Fields</source>
        <translation>필드</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="75"/>
        <source>Format</source>
        <translation>형식</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="84"/>
        <source>JPEG quality</source>
        <translation>JPEG 품질</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="91"/>
        <source>Resolution (long edge)</source>
        <translation>해상도(긴 변)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="100"/>
        <source>Include colorbar</source>
        <translation>컬러바 포함</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="105"/>
        <source>Background</source>
        <translation>배경</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="119"/>
        <source>Export Images</source>
        <translation>이미지 내보내기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="130"/>
        <source>Load an image sequence first (open the project in the main window).</source>
        <translation>먼저 이미지 시퀀스를 불러오세요(메인 창에서 프로젝트를 여세요).</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="156"/>
        <source>Choose an output folder first.</source>
        <translation>먼저 출력 폴더를 선택하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/images_tab.py" line="160"/>
        <source>No fields enabled.</source>
        <translation>활성화된 필드가 없습니다.</translation>
    </message>
</context>
<context>
    <name>InitGuessSection3D</name>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="112"/>
        <source>Clear</source>
        <translation>지우기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="74"/>
        <source>Starting Points</source>
        <translation>시드점</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="77"/>
        <source>Click one or more points on the LEFT camera, frame 1 — at least
one per connected ROI region. Each point&apos;s neighborhood is matched
automatically into the right camera (stereo offset) and into
frame 2 (motion seed), then a first-order deformation field is
propagated to every mesh node — no search tuning needed. Best for
wide stereo baselines, large first-frame motion, or discontinuous
fields. If no point is placed, the run falls back to FFT.</source>
        <translation>왼쪽 카메라 1번 프레임에서 하나 이상의 점을 클릭하십시오 — 연결된 각 ROI
영역마다 최소 하나씩. 각 점의 주변 영역이 오른쪽 카메라(스테레오 오프셋)와
2번 프레임(운동 시드)으로 자동 매칭된 뒤, 1차 변형장이 모든 메시 노드로
전파됩니다 — 탐색 파라미터 조정이 필요 없습니다. 넓은 기선, 첫 프레임의 큰
움직임 또는 불연속 장에 적합합니다. 점을 배치하지 않으면 실행 시 FFT로
대체됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="94"/>
        <location filename="../../gui/widgets/init_guess_section.py" line="192"/>
        <source>Place points…</source>
        <translation>시드점 배치…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="98"/>
        <source>Enter placement mode on the canvas. Left-click the LEFT camera,
frame 1 to ADD a point; right-click removes the nearest; Esc exits.</source>
        <translation>캔버스 배치 모드로 들어갑니다. 왼쪽 카메라 1번 프레임을 왼쪽 클릭하여
점을 추가하고, 오른쪽 클릭으로 가장 가까운 점을 제거하며, Esc로 종료합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="103"/>
        <source>Auto-place</source>
        <translation>자동 배치</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="106"/>
        <source>Place one Starting Point automatically, deep inside the ROI on
the LEFT camera, frame 1. Add more by hand for disconnected
regions or strongly varying motion.</source>
        <translation>왼쪽 카메라 프레임 1의 ROI 안쪽 깊숙이 시드점을
하나 자동 배치합니다. 끊어진 영역이나 움직임이 크게
달라지는 경우 직접 더 추가하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="113"/>
        <source>Remove all Starting Points</source>
        <translation>모든 시드점 제거</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="122"/>
        <source>FFT (cross-correlation)</source>
        <translation>FFT(상호상관)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="125"/>
        <source>Full-grid FFT cross-correlation seeds every frame&apos;s temporal
match; the search radius is the Temporal Search parameter.
The frame-1 left-right match does not use FFT: without a
Starting Point, probe patches matched along the epipolar lines
centre its search.</source>
        <translation>전체 격자 FFT 상호상관이 모든 프레임의 시간 방향 매칭 초기값을 제공합니다.
탐색 반경은 '시간 탐색' 매개변수입니다.
첫 프레임의 좌우 매칭은 FFT를 사용하지 않습니다: 시드점이 없으면
에피폴라 선을 따라 매칭한 프로브 패치가 탐색 중심을 정합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="135"/>
        <source>Previous frame</source>
        <translation>이전 프레임</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="138"/>
        <source>Start every frame from the previous frame&apos;s solution — no
cross-correlation at all. Fastest; can silently freeze on large
motion or decorrelation — the validity gate will flag affected
frames.</source>
        <translation>모든 프레임을 이전 프레임의 해에서 시작합니다 — 상호상관을
전혀 수행하지 않습니다. 가장 빠르지만 큰 움직임이나 스페클
상관 저하 시 조용히 멈출 수 있습니다 — 유효성 게이트가 해당
프레임을 표시합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="192"/>
        <source>Placing… (click to exit)</source>
        <translation>배치 중…(클릭하여 종료)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="234"/>
        <source>No point placed: the run finds the stereo offset from probe patches and seeds frame 1 by FFT. Place a point (or Auto-place) for large first-frame motion.</source>
        <translation>시드점 없음: 실행 시 프로브 패치로 스테레오 오프셋을 찾고 프레임 1을 FFT로 초기화합니다. 첫 프레임의 움직임이 크면 점을 배치(또는 자동 배치)하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="241"/>
        <location filename="../../gui/widgets/init_guess_section.py" line="274"/>
        <source>{0} point(s) placed</source>
        <translation>{0}개 점 배치됨</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="277"/>
        <source>{0} point(s) · {1}/{2} regions ready</source>
        <translation>{0}개 점 · {1}/{2} 영역 준비됨</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/init_guess_section.py" line="284"/>
        <source>{0} point(s) · {1}/{2} regions seeded — rest auto-seeded at run</source>
        <translation>{0}개 점 · {1}/{2} 영역 시드됨 — 나머지는 실행 시 자동 시드</translation>
    </message>
</context>
<context>
    <name>Issues</name>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="220"/>
        <location filename="../../gui/issue_text.py" line="30"/>
        <source>left camera</source>
        <translation>왼쪽 카메라</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="222"/>
        <location filename="../../gui/issue_text.py" line="31"/>
        <source>right camera</source>
        <translation>오른쪽 카메라</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="39"/>
        <source>calibration file not set</source>
        <translation>보정 파일이 설정되지 않았습니다</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="42"/>
        <source>left/right sequences not set</source>
        <translation>왼쪽/오른쪽 시퀀스가 설정되지 않았습니다</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="45"/>
        <source>need at least 2 frames</source>
        <translation>최소 2개 프레임이 필요합니다</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="46"/>
        <source>ROI not set</source>
        <translation>ROI가 설정되지 않았습니다</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="47"/>
        <source>ROI is empty (xmin&lt;xmax, ymin&lt;ymax required)</source>
        <translation>ROI가 비어 있습니다(xmin&lt;xmax, ymin&lt;ymax 필요)</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="50"/>
        <source>left and right sequences use the same image files</source>
        <translation>왼쪽과 오른쪽 시퀀스가 같은 이미지 파일을 사용합니다</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="66"/>
        <source>sequence length mismatch: {0} vs {1}</source>
        <translation>시퀀스 길이 불일치: {0} 대 {1}</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="70"/>
        <source>calibration file cannot be read: {0}</source>
        <translation>캘리브레이션 파일을 읽을 수 없습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="74"/>
        <source>{0}: image not readable: {1}</source>
        <translation>{0}: 이미지를 읽을 수 없음: {1}</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="78"/>
        <source>{0}: frame sizes differ ({1} vs {2})</source>
        <translation>{0}: 프레임 크기가 다릅니다({1} 대 {2})</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="82"/>
        <source>ROI mask is {0} but the images are {1}: redraw or import it again</source>
        <translation>ROI 마스크는 {0}이지만 이미지는 {1}입니다: 다시 그리거나 다시 가져오세요</translation>
    </message>
    <message>
        <location filename="../../gui/issue_text.py" line="88"/>
        <source>{0}: the calibration was made for {1} images, but the images are {2}. Use the calibration of this setup (binned or cropped images need their own calibration).</source>
        <translation>{0}: 보정은 {1} 이미지용인데 이미지는 {2}입니다. 이 셋업의 보정을 사용하세요(비닝하거나 잘라 낸 이미지에는 별도의 보정이 필요합니다).</translation>
    </message>
</context>
<context>
    <name>LeftSidebar3D</name>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="83"/>
        <source>IMAGES</source>
        <translation>이미지</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="90"/>
        <source>Drop LEFT camera
folder or click</source>
        <translation>왼쪽 카메라 폴더를
끌어놓거나 클릭</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="91"/>
        <source>Drop RIGHT camera
folder or click</source>
        <translation>오른쪽 카메라 폴더를
끌어놓거나 클릭</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="96"/>
        <source>Natural Sort (1, 2, …, 10)</source>
        <translation>자연 정렬 (1, 2, …, 10)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="99"/>
        <source>Sort file names numerically (img2 before img10). Default on; turn off for strict alphabetical order. Applies to the next folder load.</source>
        <translation>파일 이름을 숫자 순으로 정렬합니다(img2가 img10보다 앞). 기본 켜짐; 끄면 엄격한 알파벳 순입니다. 다음 폴더 불러오기부터 적용됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="117"/>
        <location filename="../../gui/panels/left_sidebar.py" line="716"/>
        <source>No images loaded</source>
        <translation>이미지가 로드되지 않았습니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="143"/>
        <source>CALIBRATION</source>
        <translation>보정</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="147"/>
        <source>WORKFLOW TYPE</source>
        <translation>워크플로 유형</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="154"/>
        <source>INITIAL GUESS</source>
        <translation>초기 추정</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="158"/>
        <source>REGION OF INTEREST</source>
        <translation>관심 영역</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="162"/>
        <source>PARAMETERS</source>
        <translation>매개변수</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="166"/>
        <source>ADVANCED</source>
        <translation>고급 설정</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="232"/>
        <source>Incremental: each frame is compared to the previous reference frame.
Suitable for large accumulated deformation, required for large rotations.

Accumulative: every frame is compared to frame 1.
Accurate for small, monotonic deformation only.</source>
        <translation>증분형: 각 프레임을 직전 기준 프레임과 비교합니다.
누적 변형이 큰 경우에 적합하며, 큰 회전에는 필수입니다.

누적형: 각 프레임을 1번 프레임과 비교합니다.
작고 단조로운 변형에만 정확합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="250"/>
        <source>Local DIC</source>
        <translation>Local DIC</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="252"/>
        <source>Local DIC: Independent subset matching (IC-GN). Fast,
preserves sharp local features. Best for small
deformations or high-quality images.

AL-DIC: Augmented Lagrangian with global FEM
regularization. Enforces displacement compatibility
between subsets. Best for large deformations, noisy
images, or when strain accuracy matters.</source>
        <translation>Local DIC: 독립 서브셋 매칭(IC-GN). 빠르고
국소 특징을 보존합니다. 작은 변형이나 고품질
이미지에 적합합니다.

AL-DIC: 전역 FEM 정칙화를 갖춘 확장 라그랑주.
서브셋 간 변위 적합성을 강제합니다. 큰 변형,
노이즈 이미지, 변형률 정확도가 중요한 경우에 적합합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="262"/>
        <source>Solver</source>
        <translation>솔버</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="336"/>
        <location filename="../../gui/panels/left_sidebar.py" line="360"/>
        <source>bbox: not set</source>
        <translation>경계 상자: 미설정</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="363"/>
        <source>bbox: {0}–{1}, {2}–{3} px</source>
        <translation>경계 상자: {0}–{1}, {2}–{3} px</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="383"/>
        <source>IC-GN subset window size in pixels (odd number). Default 33.
Larger = more robust on sparse speckle, smoother fields;
smaller = finer spatial detail but noisier. The subset must
span several speckles.</source>
        <translation>IC-GN 서브셋 창 크기(픽셀, 홀수). 기본 33.
클수록 성긴 스페클에 강하고 매끄럽게, 작을수록 공간 세부가 좋아지지만 노이즈가 늘어납니다.
서브셋은 여러 스페클을 포함해야 합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="227"/>
        <source>Accumulative</source>
        <translation>누적형</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="228"/>
        <source>Incremental</source>
        <translation>증분형</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="239"/>
        <source>Tracking Mode</source>
        <translation>추적 모드</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="318"/>
        <source>Draw on the LEFT camera, frame 1 — all later frames and the right camera follow from it.</source>
        <translation>왼쪽 카메라 1번 프레임에 그립니다 — 이후 프레임과 오른쪽 카메라는 여기서 유도됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="389"/>
        <source>Subset Size</source>
        <translation>서브셋 크기</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="397"/>
        <source>Node spacing in pixels (power of 2). Default 16. Smaller =
denser measurement grid and longer runs; larger = faster but
coarser fields. Typically ¼–½ of the Subset Size.</source>
        <translation>노드 간격(픽셀, 2의 거듭제곱). 기본 16. 작을수록 측정 격자가 조밀하고 실행이 길어지며,
클수록 빠르지만 필드가 거칠어집니다. 보통 서브셋 크기의 1/4~1/2.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="402"/>
        <source>Subset Step</source>
        <translation>서브셋 간격</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="408"/>
        <source>Stereo Search</source>
        <translation>스테레오 탐색</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="417"/>
        <source>off</source>
        <translation>끔</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="427"/>
        <source>Epipolar Band</source>
        <translation>에피폴라 밴드</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="440"/>
        <source>Temporal Search</source>
        <translation>시간 탐색</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="446"/>
        <source>Mesh refinement</source>
        <translation>메시 세분화</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="453"/>
        <source>Refine at mask boundaries (holes)</source>
        <translation>마스크 경계(구멍)에서 세분화</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="456"/>
        <source>Quadtree-subdivide mesh elements crossing interior mask
holes so the mesh hugs the hole edges. Default off (uniform
grid); enable when the ROI mask has cut-outs whose rims you
care about.</source>
        <translation>마스크 내부 구멍을 가로지르는 메시 요소를 쿼드트리 세분화하여 메시가 구멍 가장자리에 밀착하게 합니다.
기본 꺼짐(균일 격자); ROI 마스크에 가장자리가 중요한 구멍이 있을 때 켜세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="463"/>
        <source>Refine at ROI edges</source>
        <translation>ROI 가장자리에서 세분화</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="466"/>
        <source>Quadtree-subdivide mesh elements along the outer ROI
boundary. Default off; enable for curved / irregular ROI
outlines where the uniform grid staircases.</source>
        <translation>ROI 바깥 경계를 따라 메시 요소를 쿼드트리 세분화합니다.
기본 꺼짐; ROI 윤곽이 곡선/불규칙하여 균일 격자가 계단 모양이 될 때 켜세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="478"/>
        <source>How aggressively refined elements shrink: the minimum element
is step / 2^level. Default 1 (light); 3 is heavy — finer
boundary detail but many more nodes and a slower run.</source>
        <translation>세분화 요소가 줄어드는 정도: 최소 요소는 step / 2^level입니다.
기본 1(가벼움); 3은 강함 — 경계 세부가 더 정밀해지지만 노드가 크게 늘고 실행이 느려집니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="483"/>
        <source>Refinement Level</source>
        <translation>세분화 레벨</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="610"/>
        <source>Half-width (pixels) of the temporal FFT integer search that seeds
each per-frame match. Set comfortably larger than the expected
inter-frame motion; with Auto-expand on (default) the engine can
still grow the search past this on a boundary-clipped peak.</source>
        <translation>각 프레임의 매칭을 초기화하는 시간 FFT 정수 검색의 반폭(픽셀).
예상되는 프레임 간 이동보다 충분히 크게 설정하세요. 자동 확장이
켜져 있으면(기본값) 피크가 검색 경계에 닿을 때 엔진이 검색 범위를
이 값 이상으로 넓힐 수 있습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="626"/>
        <source>Current images: the engine starts the FFT search clamped to
{0} px (max(10, min(H, W) / 4 - subset)); Auto-expand can grow
it to {1} px (max(32, min(H, W) / 2)) on clipped peaks.</source>
        <translation>현재 이미지: 엔진은 실행 시작 시 FFT 검색을 {0} px
(max(10, min(H, W) / 4 - 서브셋))로 제한합니다. 피크가 잘리면
자동 확장이 이를 {1} px(max(32, min(H, W) / 2))까지 늘릴 수 있습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="622"/>
        <source>Current images: values above {0} px cannot widen the search
(the window is clamped at the image borders).</source>
        <translation>현재 이미지에서는 {0} px를 초과해도 탐색이 더 넓어지지 않습니다
(탐색 창이 이미지 경계에서 잘립니다).</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="268"/>
        <source>Extra filters (correlation, outliers)</source>
        <translation>추가 필터(상관, 이상치)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="271"/>
        <source>Post-run filters: drop points whose correlation (ZNSSD),
reprojection error or 3D-outlier distance is too poor.
Default off (keep every tracked point); enable for noisy
data when a few bad points pollute the fields. The log
reports how many points each filter removed.</source>
        <translation>실행 후 필터: 상관(ZNSSD), 재투영 오차 또는
3D 이상치 거리가 너무 나쁜 점을 제거합니다.
기본값은 끔(추적한 모든 점 유지). 잡음이 많아
몇몇 불량 점이 필드를 오염시킬 때 켜세요.
각 필터가 제거한 점의 수는 로그에 표시됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="420"/>
        <source>Epipolar band: the left-to-right match is searched only within
this many pixels of the line the calibration predicts for each
node, over the Stereo Search distance along it, so a look-alike
off the line cannot be picked. Default 15 px; never narrower
than the Epipolar limit; 0 searches a square window instead.</source>
        <translation>에피폴라 밴드: 좌우 매칭은 캘리브레이션이 각 노드에 대해
예측한 선에서 이 픽셀 수 이내만, 선을 따라서는 스테레오
탐색 거리만큼만 탐색하므로 선 밖의 비슷한 무늬를 잘못
고르지 않습니다. 기본값 15 px, 에피폴라 한계보다 좁아지지
않으며, 0이면 정사각형 창에서 탐색합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="604"/>
        <source>How far (pixels) the left-to-right stereo match searches around
each node&apos;s expected position: along the epipolar line, or in a
square window when the Epipolar Band is off. Set it larger than
the error expected in that position.</source>
        <translation>좌우 스테레오 매칭이 각 노드의 예상 위치 주변을 탐색하는
거리(픽셀): 에피폴라 선을 따라 탐색하며, 에피폴라 밴드가
꺼져 있으면 정사각형 창에서 탐색합니다. 그 위치의 예상
오차보다 크게 설정하십시오.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="648"/>
        <source>Inactive with the current Initial Guess / Tracking Mode: with
Previous frame in Accumulative mode every frame starts from the
previous result and no FFT runs, so this control has no effect.</source>
        <translation>현재 초기값 / 추적 모드에서는 비활성입니다: 누적형 모드에서 이전 프레임을
선택하면 모든 프레임이 이전 결과에서 시작하고 FFT가 실행되지 않으므로
이 설정은 효과가 없습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="663"/>
        <source>No images found in {0}</source>
        <translation>{0}에서 이미지를 찾을 수 없습니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="671"/>
        <source>left camera</source>
        <translation>왼쪽 카메라</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="671"/>
        <source>right camera</source>
        <translation>오른쪽 카메라</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="674"/>
        <source>This folder holds both cameras ({0}): using its {1} images for the {2}</source>
        <translation>이 폴더에는 두 카메라의 이미지가 모두 있습니다({0}). {2}에 이미지 {1}개를 사용합니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="685"/>
        <source>{0}: {1} images from {2}</source>
        <translation>{0}: {2}에서 이미지 {1}개</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="721"/>
        <source>Paired: {0} frames per camera</source>
        <translation>페어링됨: 카메라당 {0} 프레임</translation>
    </message>
    <message>
        <location filename="../../gui/panels/left_sidebar.py" line="727"/>
        <source>Mismatch: {0} left vs {1} right</source>
        <translation>불일치: 왼쪽 {0} / 오른쪽 {1} 프레임</translation>
    </message>
</context>
<context>
    <name>MainMenuMixin</name>
    <message>
        <location filename="../../gui/main_menu.py" line="58"/>
        <source>&amp;File</source>
        <translation>파일(&amp;F)</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="60"/>
        <source>New Project</source>
        <translation>새 프로젝트</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="66"/>
        <source>Open Project…</source>
        <translation>프로젝트 열기…</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="73"/>
        <source>Recent Projects</source>
        <translation>최근 프로젝트</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="79"/>
        <source>Save Project</source>
        <translation>프로젝트 저장</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="84"/>
        <source>Save Project As…</source>
        <translation>프로젝트를 다른 이름으로 저장…</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="94"/>
        <source>Associate .aldic3d files with pyALDIC-3D…</source>
        <translation>.aldic3d 파일을 pyALDIC-3D에 연결…</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="97"/>
        <source>Register .aldic3d so double-clicking a project file opens pyALDIC-3D (current user only, no admin rights needed).</source>
        <translation>.aldic3d를 등록하면 프로젝트 파일을 두 번 클릭할 때 pyALDIC-3D가 열립니다(현재 사용자만, 관리자 권한 불필요).</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="105"/>
        <source>Quit</source>
        <translation>종료</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="113"/>
        <source>&amp;Help</source>
        <translation>도움말(&amp;H)</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="114"/>
        <source>User Guide</source>
        <translation>사용자 가이드</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="118"/>
        <source>Keyboard Shortcuts</source>
        <translation>키보드 단축키</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="121"/>
        <source>About pyALDIC-3D</source>
        <translation>pyALDIC-3D 정보</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="132"/>
        <source>&amp;Settings</source>
        <translation>설정(&amp;S)</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="133"/>
        <location filename="../../gui/main_menu.py" line="180"/>
        <source>Language</source>
        <translation>언어</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="157"/>
        <location filename="../../gui/main_menu.py" line="163"/>
        <source>File Association</source>
        <translation>파일 연결</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="158"/>
        <source>Could not register the .aldic3d association: {0}</source>
        <translation>.aldic3d 연결을 등록할 수 없습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="165"/>
        <source>Done — double-clicking a .aldic3d file now opens it in pyALDIC-3D (registered for the current user).</source>
        <translation>완료 — 이제 .aldic3d 파일을 두 번 클릭하면 pyALDIC-3D에서 열립니다(현재 사용자에 등록됨).</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="174"/>
        <source>The interface language changes to {0} after pyALDIC-3D restarts.</source>
        <translation>pyALDIC-3D를 다시 시작하면 인터페이스 언어가 {0}(으)로 바뀝니다.</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="188"/>
        <source>Could not open a web browser. The user guide is at {0}</source>
        <translation>웹 브라우저를 열 수 없습니다. 사용자 가이드 위치: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="214"/>
        <source>(not reachable)</source>
        <translation>(접근 불가)</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="220"/>
        <source>No recent projects</source>
        <translation>최근 프로젝트 없음</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="224"/>
        <source>Clear list</source>
        <translation>목록 지우기</translation>
    </message>
    <message>
        <location filename="../../gui/main_menu.py" line="232"/>
        <source>The project file is not reachable right now: {0}</source>
        <translation>지금은 프로젝트 파일에 접근할 수 없습니다: {0}</translation>
    </message>
</context>
<context>
    <name>MainWindow3D</name>
    <message>
        <location filename="../../gui/main_window.py" line="144"/>
        <source>pyALDIC-3D ready</source>
        <translation>pyALDIC-3D 준비 완료</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="185"/>
        <source>Run an analysis first — there are no results to post-process</source>
        <translation>먼저 분석을 실행하세요. 후처리할 결과가 없습니다</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="217"/>
        <source>Strain window available — open it from the sidebar</source>
        <translation>변형률 창을 사용할 수 있습니다 — 사이드바에서 여세요</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="279"/>
        <location filename="../../gui/main_window.py" line="297"/>
        <source>Analysis Running</source>
        <translation>분석 실행 중</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="280"/>
        <source>An analysis is running — cancel it and quit?</source>
        <translation>분석이 실행 중입니다 — 취소하고 종료할까요?</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="285"/>
        <location filename="../../gui/main_window.py" line="301"/>
        <location filename="../../gui/main_window.py" line="685"/>
        <source>Yes</source>
        <translation>예</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="286"/>
        <location filename="../../gui/main_window.py" line="302"/>
        <location filename="../../gui/main_window.py" line="686"/>
        <source>No</source>
        <translation>아니요</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="298"/>
        <source>An analysis is running — cancel it and switch projects?</source>
        <translation>분석이 실행 중입니다. 취소하고 프로젝트를 전환할까요?</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="332"/>
        <source>Unsaved Changes</source>
        <translation>저장되지 않은 변경 사항</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="333"/>
        <source>The project has unsaved changes. Save them before continuing?</source>
        <translation>프로젝트에 저장되지 않은 변경 사항이 있습니다. 계속하기 전에 저장할까요?</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="340"/>
        <source>Save</source>
        <translation>저장</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="341"/>
        <source>Discard</source>
        <translation>저장 안 함</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="342"/>
        <location filename="../../gui/main_window.py" line="601"/>
        <location filename="../../gui/main_window.py" line="687"/>
        <source>Cancel</source>
        <translation>취소</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="363"/>
        <source>Switched to left camera, frame 1 for ROI editing</source>
        <translation>ROI 편집을 위해 왼쪽 카메라 프레임 1로 전환했습니다</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="368"/>
        <source>Load images first, then draw the region of interest</source>
        <translation>먼저 이미지를 불러온 다음 관심 영역을 그리세요</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="381"/>
        <source>Load images first, then place a starting point</source>
        <translation>먼저 이미지를 불러온 다음 시드점을 배치하세요</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="399"/>
        <source>Starting points are already placed; clear them to auto-place</source>
        <translation>시드점이 이미 배치되어 있습니다. 자동 배치하려면 먼저 지우세요</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="405"/>
        <source>Draw the ROI first: the point is placed inside it</source>
        <translation>먼저 ROI를 그리세요. 점은 ROI 안쪽에 배치됩니다</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="412"/>
        <source>Starting point placed automatically at ({0:.0f}, {1:.0f})</source>
        <translation>시드점을 자동 배치했습니다: ({0:.0f}, {1:.0f})</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="420"/>
        <source>Load images first, then use the brush</source>
        <translation>먼저 이미지를 불러온 다음 브러시를 사용하세요</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="507"/>
        <source>Loading project…</source>
        <translation>프로젝트 불러오는 중…</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="509"/>
        <source>Could not open the project: {0}</source>
        <translation>프로젝트를 열 수 없습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="512"/>
        <source>Could not open the project:
{0}

{1}</source>
        <translation>프로젝트를 열 수 없습니다:
{0}

{1}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="524"/>
        <source>Opened {0}</source>
        <translation>{0}을(를) 열었습니다</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="547"/>
        <source>Open cancelled: {0}</source>
        <translation>열기를 취소했습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="554"/>
        <source>Camera {0}: {1} image(s) not found (was {2}). Results stay viewable and exportable; running again needs the images.</source>
        <translation>카메라 {0}: 이미지 {1}개를 찾을 수 없습니다(원래 위치 {2}). 결과는 보고 내보낼 수 있지만 다시 실행하려면 이미지가 필요합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="561"/>
        <source>Relocated {0} camera-{1} images: {2} -&gt; {3}</source>
        <translation>카메라 {1} 이미지 {0}개의 위치를 다시 찾았습니다: {2} -&gt; {3}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="568"/>
        <source>Calibration file found at {0}</source>
        <translation>캘리브레이션 파일을 찾았습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="575"/>
        <source>The calibration file was not found; using the copy saved in the project: {0}</source>
        <translation>캘리브레이션 파일을 찾지 못해 프로젝트에 저장된 사본을 사용합니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="579"/>
        <source>The rigid motion was not removed (the results are shown as measured): {0}</source>
        <translation>강체 운동을 제거하지 않았습니다(결과는 측정값 그대로 표시): {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="591"/>
        <source>Images Not Found</source>
        <translation>이미지를 찾을 수 없음</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="594"/>
        <source>Some of this project&apos;s images cannot be found. Open it anyway? Results stay viewable and exportable; running again needs the images.</source>
        <translation>이 프로젝트의 일부 이미지를 찾을 수 없습니다. 그래도 열까요? 결과는 보고 내보낼 수 있지만 다시 실행하려면 이미지가 필요합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="600"/>
        <source>Open anyway</source>
        <translation>그래도 열기</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="609"/>
        <location filename="../../gui/main_window.py" line="619"/>
        <source>Locate Images</source>
        <translation>이미지 위치 지정</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="611"/>
        <source>The selected folder does not contain this project&apos;s camera {0} frames. Pick the folder holding the original image files, or cancel to abort opening.</source>
        <translation>선택한 폴더에 이 프로젝트의 카메라 {0} 프레임이 없습니다. 원본 이미지 파일이 있는 폴더를 선택하거나, 취소하여 열기를 중단하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="621"/>
        <source>The image folder saved with this project was not found:
{0}

Select the folder that now contains the camera {1} frames (file names must match).</source>
        <translation>프로젝트와 함께 저장된 이미지 폴더를 찾을 수 없습니다:
{0}

현재 카메라 {1} 프레임이 있는 폴더를 선택하세요(파일 이름이 일치해야 합니다).</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="628"/>
        <source>Locate images for camera {0}</source>
        <translation>카메라 {0} 이미지 위치 지정</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="670"/>
        <source>Include Results?</source>
        <translation>결과를 포함할까요?</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="671"/>
        <source>Include the analysis results in this project file?</source>
        <translation>이 프로젝트 파일에 분석 결과를 포함하시겠습니까?</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="674"/>
        <source>Including results (about {0} uncompressed) lets you reopen the project without recomputing. Choose No to save a small configuration-only file for sharing.</source>
        <translation>결과를 포함하면(비압축 약 {0}) 재계산 없이 프로젝트를 다시 열 수 있습니다. '아니요'를 선택하면 공유용의 작은 구성 전용 파일을 저장합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="712"/>
        <source>unknown size</source>
        <translation>크기 알 수 없음</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="722"/>
        <source>Saving project…</source>
        <translation>프로젝트 저장 중…</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="726"/>
        <source>Could not save the project: {0}</source>
        <translation>프로젝트를 저장할 수 없습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="730"/>
        <source>Could not save the project:
{0}

{1}

The previous version of the file, if any, is unchanged.</source>
        <translation>프로젝트를 저장할 수 없습니다:
{0}

{1}

이전 버전의 파일(있는 경우)은 그대로입니다.</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="738"/>
        <source>Saved {0}</source>
        <translation>{0}을(를) 저장했습니다</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="437"/>
        <source>Untitled</source>
        <translation>제목 없음</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="438"/>
        <source>{0}[*] — pyALDIC-3D</source>
        <translation>{0}[*] — pyALDIC-3D</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="483"/>
        <source>New project</source>
        <translation>새 프로젝트</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="492"/>
        <location filename="../../gui/main_window.py" line="511"/>
        <source>Open Project</source>
        <translation>프로젝트 열기</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="494"/>
        <location filename="../../gui/main_window.py" line="656"/>
        <source>pyALDIC-3D project (*.aldic3d)</source>
        <translation>pyALDIC-3D 프로젝트 (*.aldic3d)</translation>
    </message>
    <message>
        <location filename="../../gui/main_window.py" line="654"/>
        <location filename="../../gui/main_window.py" line="728"/>
        <source>Save Project</source>
        <translation>프로젝트 저장</translation>
    </message>
</context>
<context>
    <name>ManualParamsDialog</name>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="53"/>
        <source>Manual Camera Parameters</source>
        <translation>카메라 파라미터 수동 입력</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="61"/>
        <source>Left camera (world frame)</source>
        <translation>왼쪽 카메라(월드 좌표계)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="62"/>
        <source>Right camera</source>
        <translation>오른쪽 카메라</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="67"/>
        <source>Stereo extrinsics  (X_R = R · X_L + T)</source>
        <translation>스테레오 외부 파라미터(X_R = R · X_L + T)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="71"/>
        <source>{0} (deg)</source>
        <translation>{0} (도)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="78"/>
        <source>{0} (mm)</source>
        <translation>{0} (mm)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="87"/>
        <source>Euler composition R = Rz·Ry·Rx in degrees (MatchID/OpenCorr convention); distortion order k1, k2, p1, p2, k3 (OpenCV).</source>
        <translation>오일러 조합 R = Rz·Ry·Rx(도, MatchID/OpenCorr 규약); 왜곡 계수 순서 k1, k2, p1, p2, k3(OpenCV).</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="101"/>
        <source>Save as YAML…</source>
        <translation>YAML로 저장…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="106"/>
        <source>Cancel</source>
        <translation>취소</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="142"/>
        <source>Baseline |T| = {0:.2f} mm</source>
        <translation>기선 |T| = {0:.2f} mm</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="147"/>
        <source>Baseline is zero — enter the translation T first.</source>
        <translation>기선이 0입니다 — 먼저 병진 T를 입력하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="154"/>
        <source>Save calibration as</source>
        <translation>캘리브레이션 저장</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/manual_params_dialog.py" line="156"/>
        <source>OpenCV YAML (*.yml *.yaml *.xml)</source>
        <translation>OpenCV YAML (*.yml *.yaml *.xml)</translation>
    </message>
</context>
<context>
    <name>MeshAppearanceControls</name>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="39"/>
        <source>Mesh:</source>
        <translation>메시:</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="40"/>
        <source>Line color and width of the mesh overlay (Show Grid)</source>
        <translation>메시 오버레이 선의 색과 두께(격자 표시)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="45"/>
        <source>Mesh overlay line color — click to choose</source>
        <translation>메시 오버레이 선 색 — 클릭하여 선택</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="53"/>
        <source>Mesh overlay line width (screen pixels)</source>
        <translation>메시 오버레이 선 두께(화면 픽셀)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/mesh_appearance.py" line="79"/>
        <source>Choose mesh line color</source>
        <translation>메시 선 색 선택</translation>
    </message>
</context>
<context>
    <name>NextStepHint</name>
    <message>
        <location filename="../../gui/widgets/next_step_hint.py" line="50"/>
        <source>Load the left and right camera folders</source>
        <translation>왼쪽/오른쪽 카메라 폴더를 불러오세요</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/next_step_hint.py" line="55"/>
        <source>Calibrate from images or import a calibration</source>
        <translation>이미지로 보정하거나 보정을 가져오세요</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/next_step_hint.py" line="60"/>
        <source>Draw the ROI on the left camera, frame 1</source>
        <translation>왼쪽 카메라 1번 프레임에 ROI를 그리세요</translation>
    </message>
</context>
<context>
    <name>PairActionsMixin</name>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="58"/>
        <source>Removed {0} image pair(s)</source>
        <translation>이미지 쌍 {0}개를 제거했습니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="69"/>
        <source>Remove Image Pairs</source>
        <translation>이미지 쌍 제거</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="72"/>
        <source>Removing {0} pair(s) changes the sequence — the current results will be discarded. Continue?</source>
        <translation>{0}개의 쌍을 제거하면 시퀀스가 바뀝니다 — 현재 결과가 삭제됩니다. 계속할까요?</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="78"/>
        <source>Yes</source>
        <translation>예</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="79"/>
        <source>No</source>
        <translation>아니요</translation>
    </message>
    <message>
        <location filename="../../gui/panels/pair_actions.py" line="94"/>
        <source>Folder does not exist: {0}</source>
        <translation>폴더가 존재하지 않습니다: {0}</translation>
    </message>
</context>
<context>
    <name>PairBars</name>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="138"/>
        <source>no solve yet</source>
        <translation>아직 해 없음</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/calibration_support.py" line="160"/>
        <source>worst-camera RMS per pair; dashed = reject threshold</source>
        <translation>쌍별 최악 카메라 RMS; 점선 = 기각 임계값</translation>
    </message>
</context>
<context>
    <name>PairListWidget</name>
    <message>
        <location filename="../../gui/widgets/pair_list.py" line="25"/>
        <source>Left</source>
        <translation>왼쪽</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/pair_list.py" line="25"/>
        <source>Right</source>
        <translation>오른쪽</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/pair_list.py" line="70"/>
        <source>Remove {0} selected pair(s)</source>
        <translation>선택한 {0}개 쌍 제거</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/pair_list.py" line="73"/>
        <source>Reveal in Explorer</source>
        <translation>탐색기에서 보기</translation>
    </message>
</context>
<context>
    <name>PreviewTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="120"/>
        <source>Open this tab to render a preview.</source>
        <translation>이 탭을 열면 미리보기가 렌더링됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="128"/>
        <source>Field</source>
        <translation>필드</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="135"/>
        <source>Frame</source>
        <translation>프레임</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="144"/>
        <source>Camera</source>
        <translation>카메라</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="148"/>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="226"/>
        <source>Left</source>
        <translation>왼쪽</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="149"/>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="225"/>
        <source>Right</source>
        <translation>오른쪽</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="180"/>
        <source>FIELD APPEARANCE</source>
        <translation>필드 모양</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="185"/>
        <source>Colormap</source>
        <translation>색상 맵</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="187"/>
        <source>Auto</source>
        <translation>자동</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="188"/>
        <source>Auto range</source>
        <translation>자동 범위</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="191"/>
        <source>Range</source>
        <translation>범위</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="197"/>
        <source>Min</source>
        <translation>최소</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="198"/>
        <source>Max</source>
        <translation>최대</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="205"/>
        <source>Opacity</source>
        <translation>불투명도</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="207"/>
        <source>Apply to all fields</source>
        <translation>모든 필드에 적용</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="210"/>
        <source>Apply this field&apos;s colormap, opacity and auto-range to every enabled field (each field keeps its own min/max).</source>
        <translation>이 필드의 colormap, 불투명도, 자동 범위를 활성화된 모든 필드에 적용합니다(각 필드의 min/max는 유지).</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="220"/>
        <source>COLORBAR STYLE</source>
        <translation>컬러바 스타일</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="227"/>
        <source>Top</source>
        <translation>위</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="228"/>
        <source>Bottom</source>
        <translation>아래</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="232"/>
        <source>Position</source>
        <translation>위치</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="238"/>
        <source>Font size</source>
        <translation>글꼴 크기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="244"/>
        <source>Font family</source>
        <translation>글꼴</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="252"/>
        <source>Bar thickness</source>
        <translation>막대 두께</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="255"/>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="274"/>
        <source>Black</source>
        <translation>검정</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="255"/>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="274"/>
        <source>White</source>
        <translation>흰색</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="258"/>
        <source>Background</source>
        <translation>배경</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="266"/>
        <source>Add a blank border around the exported content, as a fraction of the long edge (0 = none).</source>
        <translation>내보내는 콘텐츠 주위에 여백 테두리를 추가합니다. 너비는 긴 변에 대한 비율입니다(0 = 없음).</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="271"/>
        <source>Margin</source>
        <translation>여백</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="277"/>
        <source>Margin color</source>
        <translation>여백 색상</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="279"/>
        <source>Refresh preview</source>
        <translation>미리보기 새로고침</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="531"/>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="545"/>
        <source>Preview failed: </source>
        <translation>미리보기 실패: </translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="430"/>
        <source>Enable a field on the Images tab to preview.</source>
        <translation>미리보려면 Images 탭에서 필드를 활성화하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/preview_tab.py" line="549"/>
        <source>No data for this field/frame.</source>
        <translation>이 필드/프레임에 데이터가 없습니다.</translation>
    </message>
</context>
<context>
    <name>Progress</name>
    <message>
        <location filename="../../gui/progress_text.py" line="30"/>
        <source>Preparing: checking the images and building the mesh</source>
        <translation>준비 중: 이미지 확인 및 메시 생성</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="33"/>
        <source>Preparing: initial guess for the left camera</source>
        <translation>준비 중: 왼쪽 카메라 초기값</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="36"/>
        <source>Preparing: mesh and initial guess for the right camera</source>
        <translation>준비 중: 오른쪽 카메라 메시와 초기값</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="39"/>
        <source>Preparing: estimating the stereo offset</source>
        <translation>준비 중: 스테레오 오프셋 추정</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="42"/>
        <location filename="../../gui/progress_text.py" line="53"/>
        <source>tracking complete</source>
        <translation>추적 완료</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="43"/>
        <source>normalizing images</source>
        <translation>이미지 정규화 중</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="46"/>
        <location filename="../../gui/progress_text.py" line="49"/>
        <source>composing displacements</source>
        <translation>변위 합성 중</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="52"/>
        <source>assembling results</source>
        <translation>결과 조립 중</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="62"/>
        <source>Left camera</source>
        <translation>왼쪽 카메라</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="64"/>
        <source>Right camera</source>
        <translation>오른쪽 카메라</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="66"/>
        <source>{0}: {1}</source>
        <translation>{0}: {1}</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="74"/>
        <source>tracking frame {0} of {1}</source>
        <translation>프레임 {0}/{1} 추적 중</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="80"/>
        <source>verifying frame {0} of {1} (keeping the frames tracked before the stop)</source>
        <translation>프레임 {0}/{1} 검증 중(중지 전에 추적한 프레임 유지)</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="85"/>
        <source>verifying frame {0} of {1}</source>
        <translation>프레임 {0}/{1} 검증 중</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="89"/>
        <source>assembling frame {0} of {1}</source>
        <translation>프레임 {0}/{1} 조립 중</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="94"/>
        <source>strain: frame {0} of {1}</source>
        <translation>변형률: 프레임 {0}/{1}</translation>
    </message>
    <message>
        <location filename="../../gui/progress_text.py" line="99"/>
        <source>Preparing: matching the two cameras at {0} nodes</source>
        <translation>준비 중: 노드 {0}개에서 두 카메라 매칭</translation>
    </message>
</context>
<context>
    <name>ProgressRow</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="156"/>
        <source>Cancel</source>
        <translation>취소</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/common.py" line="173"/>
        <source>Exporting…</source>
        <translation>내보내는 중…</translation>
    </message>
</context>
<context>
    <name>QCoreApplication.self</name>
    <message>
        <location filename="../../gui/dialogs/calibration_board.py" line="225"/>
        <source>{0}: the board images are not all the same size ({1} is {2}, {3} is {4}). Use images of one size for each camera.</source>
        <translation>{0}: 보드 이미지의 크기가 모두 같지 않습니다({1}은(는) {2}, {3}은(는) {4}). 카메라마다 같은 크기의 이미지를 사용하세요.</translation>
    </message>
</context>
<context>
    <name>ROIToolbar</name>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="75"/>
        <source>+ Add</source>
        <translation>+ 추가</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="77"/>
        <source>Add region to the Region of Interest (Polygon / Rectangle / Circle)</source>
        <translation>관심 영역에 도형을 추가합니다(다각형 / 사각형 / 원)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="81"/>
        <source>Cut</source>
        <translation>잘라내기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="83"/>
        <source>Cut region from the Region of Interest (Polygon / Rectangle / Circle)</source>
        <translation>관심 영역에서 도형을 잘라냅니다(다각형 / 사각형 / 원)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="87"/>
        <source>+ Refine</source>
        <translation>+ 세분화</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="90"/>
        <source>Paint extra mesh-refinement zones with a brush
(on the LEFT camera, frame 1 — the reference mesh geometry)</source>
        <translation>브러시로 추가 메시 세분화 영역을 칠합니다
(왼쪽 카메라 프레임 1 — 참조 메시 형상)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="110"/>
        <source>Import</source>
        <translation>가져오기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="111"/>
        <source>Import mask from image file</source>
        <translation>이미지 파일에서 마스크 가져오기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="120"/>
        <source>Save</source>
        <translation>저장</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="121"/>
        <source>Save current mask to PNG file</source>
        <translation>현재 마스크를 PNG 파일로 저장</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="126"/>
        <source>Invert</source>
        <translation>반전</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="127"/>
        <source>Invert the Region of Interest mask</source>
        <translation>관심 영역 마스크 반전</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="132"/>
        <source>Clear</source>
        <translation>지우기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="133"/>
        <source>Clear all Region of Interest masks</source>
        <translation>모든 관심 영역 마스크 지우기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="159"/>
        <source>Polygon</source>
        <translation>다각형</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="163"/>
        <source>Rectangle</source>
        <translation>사각형</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="167"/>
        <source>Circle</source>
        <translation>원</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="171"/>
        <source>Circle (3-point)</source>
        <translation>원(3점)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="185"/>
        <source>Radius</source>
        <translation>반경</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="202"/>
        <source>Paint</source>
        <translation>칠하기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="206"/>
        <source>Erase</source>
        <translation>지우기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="215"/>
        <source>Clear Brush</source>
        <translation>브러시 지우기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="247"/>
        <source>Import Mask Image</source>
        <translation>마스크 이미지 가져오기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/roi_toolbar.py" line="249"/>
        <source>Images (*.png *.bmp *.tif *.tiff *.jpg *.jpeg);;All Files (*)</source>
        <translation>이미지 (*.png *.bmp *.tif *.tiff *.jpg *.jpeg);;모든 파일 (*)</translation>
    </message>
</context>
<context>
    <name>RefUpdateSection3D</name>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="55"/>
        <source>Reference Update</source>
        <translation>기준 프레임 갱신</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="60"/>
        <source>Every Frame</source>
        <translation>매 프레임</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="61"/>
        <source>Every N Frames</source>
        <translation>N 프레임마다</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="62"/>
        <source>Custom Frames</source>
        <translation>사용자 지정 프레임</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="65"/>
        <source>How often the incremental reference frame advances.
Every Frame (default): frame k matches against k−1 — tracks
large accumulated deformation, but drift can accumulate.
Every N Frames: the reference advances only every N frames —
less drift, needs correlation to survive N frames of motion.
Custom Frames: reference updates exactly at the listed frames.</source>
        <translation>증분 모드에서 기준 프레임을 전진시키는 빈도.
매 프레임(기본): 프레임 k를 k−1과 매칭 — 큰 누적 변형을
추적하지만 드리프트가 쌓일 수 있습니다.
N 프레임마다: 기준이 N 프레임마다만 전진 — 드리프트는 줄지만
상관성이 N 프레임 분량의 이동을 견뎌야 합니다.
사용자 지정 프레임: 나열된 프레임에서만 기준을 갱신합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="78"/>
        <source>Update every</source>
        <translation>갱신 간격</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="85"/>
        <source> frames</source>
        <translation> 프레임</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="87"/>
        <source>Reference-update interval N: frames k use the last reference at i·N &lt; k</source>
        <translation>기준 갱신 간격 N: 프레임 k는 i·N &lt; k인 가장 최근 기준을 사용합니다</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="93"/>
        <source>e.g. 5, 10, 20 (0-based frame indices)</source>
        <translation>예: 5, 10, 20 (0부터 시작하는 프레임 번호)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="96"/>
        <source>Comma-separated 0-based frame indices that become reference
frames (frame 0 always is one). The last frame cannot be a
reference.</source>
        <translation>기준 프레임이 될 0부터 시작하는 프레임 번호를 쉼표로 구분해
입력합니다(프레임 0은 항상 기준입니다). 마지막 프레임은 기준이
될 수 없습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/ref_update_section.py" line="141"/>
        <source>Enter comma-separated 0-based frame numbers, e.g. 5, 10, 20</source>
        <translation>쉼표로 구분된 0부터 시작하는 프레임 번호를 입력하세요. 예: 5, 10, 20</translation>
    </message>
</context>
<context>
    <name>RightSidebar3D</name>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="99"/>
        <source>Run 3D Analysis</source>
        <translation>3D 분석 실행</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="105"/>
        <location filename="../../gui/panels/right_sidebar.py" line="457"/>
        <source>Run the full stereo correspondence + triangulation pipeline on the loaded image pairs (F5).</source>
        <translation>불러온 이미지 쌍에 대해 전체 스테레오 대응 + 삼각측량 파이프라인을 실행합니다(F5).</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="112"/>
        <source>Cancel</source>
        <translation>취소</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="127"/>
        <source>Export Results</source>
        <translation>결과 내보내기</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="135"/>
        <source>Open Strain Window</source>
        <translation>변형률 창 열기</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="148"/>
        <source>Parameters changed since this result — re-run to update</source>
        <translation>이 결과 이후 매개변수가 변경되었습니다 — 다시 실행하여 업데이트하세요</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="156"/>
        <source>PROGRESS</source>
        <translation>진행률</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="163"/>
        <location filename="../../gui/panels/right_sidebar.py" line="639"/>
        <source>Ready</source>
        <translation>준비 완료</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="168"/>
        <source>ELAPSED  --:--</source>
        <translation>경과  --:--</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="171"/>
        <source>REMAINING  --:--</source>
        <translation>남음  --:--</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="177"/>
        <source>FIELD</source>
        <translation>표시 필드</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="183"/>
        <source>Show on deformed frame</source>
        <translation>변형 프레임에 표시</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="187"/>
        <source>When checked, overlay results on the deformed (current) frame instead of the reference frame</source>
        <translation>체크하면 결과를 기준 프레임 대신 변형(현재) 프레임에 겹쳐 표시합니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="196"/>
        <source>Camera</source>
        <translation>카메라</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="200"/>
        <source>Left</source>
        <translation>왼쪽</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="203"/>
        <source>Show the LEFT camera&apos;s images (the reference view: ROI, seed and mesh live here). Default.</source>
        <translation>왼쪽 카메라의 이미지를 표시합니다(기준 뷰: ROI, 시작점, 메시가 여기에 정의됨). 기본값.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="207"/>
        <source>Right</source>
        <translation>오른쪽</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="210"/>
        <source>Show the RIGHT camera&apos;s images with the field warped onto them — a cross-check that the stereo match is sound.</source>
        <translation>오른쪽 카메라의 이미지에 필드를 워핑하여 표시합니다 — 스테레오 매칭이 건전한지 교차 확인용입니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="226"/>
        <source>VISUALIZATION</source>
        <translation>시각화</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="229"/>
        <source>Colormap</source>
        <translation>색상 맵</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="237"/>
        <source>Colormap for the field overlay and the 3D surface. Default turbo (perceptually ordered, high contrast); pick RdBu_r or coolwarm for signed fields centered on zero.</source>
        <translation>필드 오버레이와 3D 표면에 사용하는 컬러맵. 기본값 turbo(지각적 순서, 고대비). 0을 중심으로 한 부호 있는 필드에는 RdBu_r 또는 coolwarm을 선택하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="246"/>
        <source>Auto range</source>
        <translation>자동 범위</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="250"/>
        <source>Rescale the color range to each frame&apos;s data range (2–98 percentile of the visible values). Default on; uncheck to type fixed Min/Max bounds that hold across frames.</source>
        <translation>각 프레임의 데이터 범위에 맞춰 색상 범위를 다시 조정합니다(표시 값의 2–98 백분위수). 기본 켜짐; 체크를 해제하면 모든 프레임에 유지되는 고정 최소/최대 값을 입력할 수 있습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="262"/>
        <source>Min</source>
        <translation>최소</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="270"/>
        <source>Lower color-range bound (only with Auto range off)</source>
        <translation>색상 범위 하한(자동 범위가 꺼져 있을 때만)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="271"/>
        <source>Upper color-range bound (only with Auto range off)</source>
        <translation>색상 범위 상한(자동 범위가 꺼져 있을 때만)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="277"/>
        <source>Max</source>
        <translation>최대</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="283"/>
        <source>Opacity</source>
        <translation>불투명도</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="290"/>
        <source>Overlay opacity (0 = transparent, 100 = opaque)</source>
        <translation>오버레이 불투명도(0 = 투명, 100 = 불투명)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="297"/>
        <source>UNITS</source>
        <translation>단위</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="304"/>
        <source>LOG</source>
        <translation>로그</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="313"/>
        <source>All messages</source>
        <translation>모든 메시지</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="314"/>
        <source>Info</source>
        <translation>정보</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="315"/>
        <source>Warnings + errors</source>
        <translation>경고 + 오류</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="316"/>
        <source>Errors only</source>
        <translation>오류만</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="319"/>
        <source>Show only log messages of this severity</source>
        <translation>이 심각도의 로그 메시지만 표시</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="322"/>
        <source>Save…</source>
        <translation>저장…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="327"/>
        <source>Save the full log to a text file</source>
        <translation>전체 로그를 텍스트 파일로 저장</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="330"/>
        <source>Clear</source>
        <translation>지우기</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="335"/>
        <source>Clear the log console (messages are not recoverable)</source>
        <translation>로그 콘솔을 지웁니다(메시지는 복구할 수 없음)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="420"/>
        <source>Save log</source>
        <translation>로그 저장</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="420"/>
        <source>Text files (*.txt)</source>
        <translation>텍스트 파일 (*.txt)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="431"/>
        <source>Log saved to {0}</source>
        <translation>로그를 저장했습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="453"/>
        <location filename="../../gui/panels/right_sidebar.py" line="469"/>
        <source>Not ready — {0}</source>
        <translation>준비되지 않음 — {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="473"/>
        <source>Ready to run. No starting point: the stereo offset is found automatically and frame 1 is seeded by FFT.</source>
        <translation>실행할 수 있습니다. 시드점 없음: 스테레오 오프셋은 자동으로 찾고 프레임 1은 FFT로 초기화합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="478"/>
        <source>Ready to run.</source>
        <translation>실행할 준비가 되었습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="513"/>
        <source>Export displacement and strain results to NPZ / MAT / CSV</source>
        <translation>변위 및 변형률 결과를 NPZ / MAT / CSV로 내보내기</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="517"/>
        <source>Compute and visualize strain in a separate post-processing window. Requires displacement results from a completed Run.</source>
        <translation>별도의 후처리 창에서 변형률을 계산·시각화합니다. 완료된 실행의 변위 결과가 필요합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="523"/>
        <source>Available after the running analysis finishes.</source>
        <translation>실행 중인 분석이 끝나면 사용할 수 있습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="525"/>
        <source>Run an analysis first — there are no results yet.</source>
        <translation>먼저 분석을 실행하세요 — 아직 결과가 없습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="543"/>
        <source>Not ready: {0}</source>
        <translation>준비되지 않음: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="560"/>
        <source>Starting 3D analysis…</source>
        <translation>3D 분석을 시작하는 중…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="579"/>
        <source>Cancelling — finishing current frame…</source>
        <translation>취소 중 — 현재 프레임을 마무리하는 중…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="580"/>
        <source>Cancelling…</source>
        <translation>취소하는 중…</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="605"/>
        <source>Stopped early — partial results kept</source>
        <translation>조기 중단 — 부분 결과가 유지되었습니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="598"/>
        <source>Analysis complete</source>
        <translation>분석 완료</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="428"/>
        <location filename="../../gui/panels/right_sidebar.py" line="617"/>
        <source>Failed: {0}</source>
        <translation>실패: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="118"/>
        <source>Cancel the current analysis. Frames computed so far are kept as a partial result; only when nothing was computed yet does the run return to IDLE.</source>
        <translation>현재 분석을 취소합니다. 지금까지 계산된 프레임은 부분 결과로 유지됩니다. 아직 아무것도 계산되지 않은 경우에만 실행이 대기 상태로 돌아갑니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="616"/>
        <source>Analysis failed</source>
        <translation>분석 실패</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="621"/>
        <source>Analysis Failed</source>
        <translation>분석 실패</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="623"/>
        <source>The analysis stopped with an error:

{0}

The log has the details.</source>
        <translation>분석이 오류로 중단되었습니다:

{0}

자세한 내용은 로그를 확인하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="642"/>
        <source>Run cancelled</source>
        <translation>실행이 취소되었습니다</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="557"/>
        <location filename="../../gui/panels/right_sidebar.py" line="640"/>
        <location filename="../../gui/panels/right_sidebar.py" line="649"/>
        <source>ELAPSED  {0}</source>
        <translation>경과  {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/right_sidebar.py" line="558"/>
        <location filename="../../gui/panels/right_sidebar.py" line="597"/>
        <location filename="../../gui/panels/right_sidebar.py" line="641"/>
        <location filename="../../gui/panels/right_sidebar.py" line="655"/>
        <source>REMAINING  {0}</source>
        <translation>남음  {0}</translation>
    </message>
</context>
<context>
    <name>RigidMotion</name>
    <message>
        <location filename="../../gui/rigid_motion_text.py" line="17"/>
        <source>translation</source>
        <translation>병진</translation>
    </message>
    <message>
        <location filename="../../gui/rigid_motion_text.py" line="19"/>
        <source>translation + rotation</source>
        <translation>병진 + 회전</translation>
    </message>
    <message>
        <location filename="../../gui/rigid_motion_text.py" line="21"/>
        <source>off</source>
        <translation>끔</translation>
    </message>
    <message>
        <location filename="../../gui/rigid_motion_text.py" line="30"/>
        <source> · rigid motion removed ({0})</source>
        <translation> · 강체 운동 제거됨({0})</translation>
    </message>
</context>
<context>
    <name>RigidMotionPanel3D</name>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="51"/>
        <source>Remove</source>
        <translation>제거</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="55"/>
        <source>Off</source>
        <translation>끔</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="55"/>
        <source>Translation only</source>
        <translation>병진만</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="55"/>
        <source>Translation + rotation</source>
        <translation>병진 + 회전</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="61"/>
        <source>Remove each frame&apos;s best-fit rigid-body motion (relative to frame 1)
from the displacement everywhere: the field maps, the 3D view,
the strain and every export. Green-Lagrange strain is unchanged
by it; the displacement and the slopes ∂w/∂x, ∂w/∂y are not.</source>
        <translation>각 프레임(프레임 1 기준)의 최적 강체 운동을 모든 곳의
변위에서 제거합니다: 필드 맵, 3D 뷰, 변형률, 모든 내보내기.
Green-Lagrange 변형률은 변하지 않지만,
변위와 기울기 ∂w/∂x, ∂w/∂y는 달라집니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="80"/>
        <source>+ Rectangle</source>
        <translation>+ 사각형</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="81"/>
        <source>+ Polygon</source>
        <translation>+ 다각형</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="82"/>
        <source>− Rectangle</source>
        <translation>− 사각형</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="83"/>
        <source>− Polygon</source>
        <translation>− 다각형</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="89"/>
        <source>Add an area to the fit region (drawn on frame 1)</source>
        <translation>피팅 영역에 범위 추가(프레임 1에서 그림)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="91"/>
        <source>Remove an area from the fit region</source>
        <translation>피팅 영역에서 범위 제외</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="98"/>
        <source>Use all valid points</source>
        <translation>모든 유효 점 사용</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="100"/>
        <source>Clear the drawn region: fit on every valid point</source>
        <translation>그린 영역 지우기: 모든 유효 점으로 피팅</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="104"/>
        <source>Show fit region</source>
        <translation>피팅 영역 표시</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/rigid_motion_panel.py" line="115"/>
        <source>Per frame: shift of the fitted points&apos; centroid ΔX/ΔY/ΔZ (µm), rotation θ (mrad), fit residual RMS (µm), points used N.</source>
        <translation>프레임별: 피팅 점 중심의 이동 ΔX/ΔY/ΔZ(µm), 회전 θ(mrad), 피팅 잔차 RMS(µm), 사용된 점 수 N.</translation>
    </message>
</context>
<context>
    <name>RunErrors</name>
    <message>
        <location filename="../../gui/run_error_text.py" line="26"/>
        <source>No point of frame 1 could be matched between the left and right images: the stereo check rejected {0} links for their distance from the epipolar line (median {1} px). The calibration probably does not match these images (a camera moved, a wrong file, or left and right swapped). Check or redo the calibration.</source>
        <translation>프레임 1의 어떤 점도 왼쪽과 오른쪽 이미지 사이에서 대응시키지 못했습니다: 스테레오 검사가 에피폴라 선과의 거리 때문에 {0}개의 대응을 제외했습니다(중앙값 {1} px). 보정이 이 이미지와 맞지 않을 가능성이 큽니다(카메라 이동, 잘못된 파일, 좌우 뒤바뀜). 보정을 확인하거나 다시 하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/run_error_text.py" line="34"/>
        <source>No point of frame 1 could be matched between the left and right images. Likely causes, most likely first: (1) left and right are swapped: load the left camera&apos;s images as the left camera; (2) the calibration does not belong to these images (another rig or session, or binned or cropped images); (3) the region of interest has no speckle texture. Otherwise check the Starting Point and that both cameras see the region.</source>
        <translation>프레임 1의 어떤 점도 왼쪽과 오른쪽 이미지 사이에서 대응시키지 못했습니다. 가능성이 높은 순서의 원인: (1) 좌우가 뒤바뀜: 왼쪽 카메라의 이미지를 왼쪽 카메라로 불러오세요; (2) 보정이 이 이미지의 것이 아님(다른 장비나 다른 세션, 또는 비닝하거나 잘라 낸 이미지); (3) 관심 영역에 스페클 무늬가 없음. 그 밖에는 시드점과 두 카메라 모두 그 영역을 보는지 확인하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/run_error_text.py" line="48"/>
        <source>This run would need about {0} GB of memory, more than {1} of the {2} GB available, for {3} frames. Analyse fewer frames, choose a coarser PARAMETERS &gt; Subset Step, or draw a smaller region of interest; closing other applications also helps.</source>
        <translation>이 실행에는 약 {0} GB의 메모리가 필요해 사용 가능한 {2} GB의 {1}을(를) 넘습니다({3}프레임). 분석할 프레임 수를 줄이거나, 매개변수 &gt; 서브셋 간격을 더 크게 하거나, 관심 영역을 더 작게 그리세요. 다른 프로그램을 닫는 것도 도움이 됩니다.</translation>
    </message>
</context>
<context>
    <name>RunSummaryMixin</name>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="25"/>
        <source>Analysis complete</source>
        <translation>분석 완료</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="50"/>
        <source>Stopped early at frame {0}/{1} — kept {2} computed frames (later frames are empty)</source>
        <translation>프레임 {0}/{1}에서 조기 중단 — 계산된 {2}개 프레임을 유지했습니다(이후 프레임은 비어 있음)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="56"/>
        <source>Run interrupted: {0}</source>
        <translation>실행이 중단되었습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="60"/>
        <source>Frame-1 stereo match: {0}/{1} points matched ({2}%)</source>
        <translation>1번 프레임 스테레오 매칭: {0}/{1}개 점 매칭됨 ({2}%)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="69"/>
        <source>Camera {0}: validity gate removed {1} node-frames (correlation with the reference frame failed)</source>
        <translation>카메라 {0}: 유효성 게이트가 노드 프레임 {1}개를 제거함 (기준 프레임과의 상관 검증 실패)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="76"/>
        <source>Frame {0}: only {1}% of points valid</source>
        <translation>프레임 {0}: 점의 {1}%만 유효</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="83"/>
        <source>Quality gate (ZNSSD) removed {0} positions</source>
        <translation>품질 게이트(ZNSSD)가 위치 {0}개를 제거함</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="84"/>
        <source>Reprojection gate removed {0} positions</source>
        <translation>재투영 게이트가 위치 {0}개를 제거함</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="85"/>
        <source>3D outlier filter removed {0} positions</source>
        <translation>3D 이상치 필터가 위치 {0}개를 제거함</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="100"/>
        <source>Frame {0} is the first of {1} frames whose left-right point pairs lie off their epipolar lines (median up to {2} px; frame 1: {3} px): the two images of those frames probably do not show the same moment. Likely causes: an image missing from or added to one camera&apos;s sequence, unsynchronised cameras, or a camera that moved during the test. Check that the left and right image lists pair up frame by frame; the 3D results of those frames are not reliable.</source>
        <translation>프레임 {0}은(는) 좌우 점 쌍이 에피폴라 선에서 벗어난 {1}개 프레임 중 첫 번째입니다(중앙값 최대 {2} px, 프레임 1: {3} px): 이 프레임들의 두 이미지는 같은 순간을 찍은 것이 아닐 가능성이 큽니다. 가능한 원인: 한 카메라의 시퀀스에서 이미지가 빠졌거나 더 있음, 카메라가 동기화되지 않음, 시험 중 카메라가 움직임. 왼쪽과 오른쪽 이미지 목록이 프레임별로 짝이 맞는지 확인하세요. 이 프레임들의 3D 결과는 신뢰할 수 없습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="120"/>
        <source>Camera {0}: the initial-guess search had to widen on {1} frames (up to {2} px), which slows the run. If the motion between reference frames is that large, raise PARAMETERS &gt; Temporal Search.</source>
        <translation>카메라 {0}: 초기 추정 탐색 범위를 {1}개 프레임에서 넓혀야 했습니다(최대 {2} px). 실행이 느려집니다. 기준 프레임 사이의 움직임이 실제로 이만큼 크다면 매개변수 &gt; 시간 탐색을 늘리세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="126"/>
        <source>Camera {0}: the initial-guess search had to widen on {1} frames (up to {2} px), which slows the run. In incremental mode this usually means the frame-1 region no longer covers the specimen at later reference frames: import per-frame masks (REGION OF INTEREST) or use WORKFLOW TYPE &gt; Accumulative.</source>
        <translation>카메라 {0}: 초기 추정 탐색 범위를 {1}개 프레임에서 넓혀야 했습니다(최대 {2} px). 실행이 느려집니다. 증분형에서는 보통 프레임 1 영역이 이후 기준 프레임에서 시편을 더 이상 덮지 못한다는 뜻입니다: 프레임별 마스크를 가져오거나(관심 영역) 워크플로 유형 &gt; 누적형을 사용하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="144"/>
        <source>Validity falls from {0}% (frame 2) to {1}%: tracking every frame against frame 1 cannot follow large deformation. Try WORKFLOW TYPE &gt; Incremental.</source>
        <translation>유효율이 {0}%(프레임 2)에서 {1}%로 떨어집니다: 모든 프레임을 프레임 1과 비교하는 추적은 큰 변형을 따라가지 못합니다. 워크플로 유형 &gt; 증분형을 사용해 보세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="150"/>
        <source>Validity falls from {0}% (frame 2) to {1}%: the motion between reference frames is too large to track. Update the reference every frame (Reference Update &gt; Every Frame).</source>
        <translation>유효율이 {0}%(프레임 2)에서 {1}%로 떨어집니다: 기준 프레임 사이의 움직임이 너무 커서 추적할 수 없습니다. 기준 프레임을 매 프레임 갱신하세요(기준 프레임 갱신 &gt; 매 프레임).</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="156"/>
        <source>Validity falls from {0}% (frame 2) to {1}%: if the valid region changes during the test (cracks, failure), import per-frame masks (REGION OF INTEREST).</source>
        <translation>유효율이 {0}%(프레임 2)에서 {1}%로 떨어집니다: 시험 중 유효 영역이 바뀌면(균열, 파단) 프레임별 마스크를 가져오세요(관심 영역).</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="164"/>
        <source>No valid points in ANY frame — the run produced an empty result. Check ROI, masks and seeding (details above).</source>
        <translation>어느 프레임에도 유효한 점이 없습니다 — 실행 결과가 비어 있습니다. ROI, 마스크, 시드 설정을 확인하십시오(자세한 내용은 위 참조).</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="172"/>
        <source>Partial result — {0} of {1} frames computed, median validity {2}%</source>
        <translation>부분 결과 — {1}프레임 중 {0}프레임 계산됨, 유효율 중앙값 {2}%</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="180"/>
        <source>Analysis complete — {0} frames, median validity {1}%, {2} frame(s) below {3}% (see above)</source>
        <translation>분석 완료 — 프레임 {0}개, 유효율 중앙값 {1}%, {2}개 프레임이 {3}% 미만 (위 참조)</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="193"/>
        <source>Analysis complete — {0} frames, median validity {1}%</source>
        <translation>분석 완료 — {0}프레임, 유효율 중앙값 {1}%</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="215"/>
        <source>Stereo check removed {0} links for weak left-right correlation (ZNSSD above {1}) and {2} for epipolar distance (above {3} px).</source>
        <translation>스테레오 검사가 좌우 상관이 약한(ZNSSD {1} 초과) 대응 {0}개와 에피폴라 거리({3} px 초과) 때문에 {2}개를 제거했습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="227"/>
        <source>The frame-1 stereo links lie a median {0} px from their epipolar lines: the calibration probably does not match these images (a camera moved, a wrong file, or left and right swapped). Check or redo the calibration.</source>
        <translation>프레임 1의 스테레오 대응이 에피폴라 선에서 중앙값 {0} px 떨어져 있습니다: 보정이 이 이미지와 맞지 않을 가능성이 큽니다(카메라 이동, 잘못된 파일, 좌우 뒤바뀜). 보정을 확인하거나 다시 하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="234"/>
        <source>Many frame-1 stereo links lie off their epipolar lines: the calibration probably does not match these images (a camera moved, a wrong file, or left and right swapped). Check or redo the calibration.</source>
        <translation>프레임 1의 많은 스테레오 대응이 에피폴라 선에서 벗어나 있습니다: 보정이 이 이미지와 맞지 않을 가능성이 큽니다(카메라 이동, 잘못된 파일, 좌우 뒤바뀜). 보정을 확인하거나 다시 하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="244"/>
        <source>The frame-1 stereo links lie a median {0} px from their epipolar lines (a calibration that fits the images gives under 0.3 px): a camera has probably moved since the calibration (bumped, refocused or re-aimed), which biases the 3D shape and displacements. Recalibrate the rig as it stands now.</source>
        <translation>프레임 1의 스테레오 대응이 에피폴라 선에서 중앙값 {0} px 떨어져 있습니다(이미지에 맞는 보정이면 0.3 px 미만): 보정 이후 카메라가 움직였을 가능성이 큽니다(부딪힘, 초점 재조정, 방향 변경). 이는 3D 형상과 변위에 편향을 줍니다. 현재 상태의 장비로 다시 보정하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="255"/>
        <source>Correct stereo links can correlate weakly on a rough or strongly inclined surface. If points are missing, raise ADVANCED &gt; Result checks &gt; Stereo check (for example to 1.0).</source>
        <translation>거칠거나 크게 기울어진 표면에서는 올바른 스테레오 대응도 상관이 약할 수 있습니다. 점이 빠진다면 고급 설정 &gt; 결과 검사 &gt; 스테레오 검사 값을 올리세요(예: 1.0).</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="268"/>
        <source>Camera {0}: on frame {1}, {2} points lay more than {3} px from the nearest point measured on reference frame {4}; their displacement was copied from that point and may be wrong ({5} frames affected). Give each reference frame a region of interest that covers the specimen (per-frame masks, REGION OF INTEREST).</source>
        <translation>카메라 {0}: 프레임 {1}에서 {2}개 점이 참조 프레임 {4}에서 측정된 가장 가까운 점과 {3} px 이상 떨어져 있었습니다. 이 점들의 변위는 그 점에서 복사된 것이라 틀릴 수 있습니다(영향받은 프레임 {5}개). 각 참조 프레임에 시편을 덮는 관심 영역을 지정하세요(프레임별 마스크, 관심 영역).</translation>
    </message>
    <message>
        <location filename="../../gui/panels/run_summary.py" line="283"/>
        <source>Camera {0}: {1} of {2} points ({3}%) stopped being tracked by frame {4}: they moved onto pixels outside the region of interest or where nothing was measured. Check that each frame&apos;s region of interest covers the specimen.</source>
        <translation>카메라 {0}: 프레임 {4}까지 {2}개 점 중 {1}개({3}%)의 추적이 멈췄습니다: 관심 영역 밖이나 측정값이 없는 픽셀로 이동했습니다. 각 프레임의 관심 영역이 시편을 덮는지 확인하세요.</translation>
    </message>
</context>
<context>
    <name>RunWarnings</name>
    <message>
        <location filename="../../gui/warning_text.py" line="24"/>
        <source>No Starting Point placed: frame 1 is seeded by an FFT search (place a point for large first-frame motion)</source>
        <translation>시드점 없음: 프레임 1은 FFT 탐색으로 초기화됩니다(첫 프레임의 움직임이 크면 점을 배치하세요)</translation>
    </message>
    <message>
        <location filename="../../gui/warning_text.py" line="32"/>
        <source>FFT search range reduced from {0} to {1} px to fit the {2} × {3} px images</source>
        <translation>{2} × {3} px 이미지에 맞추어 FFT 탐색 범위를 {0} px에서 {1} px로 줄였습니다</translation>
    </message>
</context>
<context>
    <name>ShortcutsDialog</name>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="74"/>
        <source>Keyboard Shortcuts</source>
        <translation>키보드 단축키</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="86"/>
        <source>Run the 3D analysis</source>
        <translation>3D 해석 실행</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="87"/>
        <source>Fit the image to the viewport</source>
        <translation>이미지를 뷰포트에 맞춤</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="88"/>
        <source>Zoom in / out</source>
        <translation>확대 / 축소</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="89"/>
        <source>Previous / next frame</source>
        <translation>이전 / 다음 프레임</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="90"/>
        <source>Play / pause (on the canvas: hold to pan)</source>
        <translation>재생 / 일시정지(캔버스에서는 길게 눌러 이동)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="91"/>
        <source>New project</source>
        <translation>새 프로젝트</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="92"/>
        <source>Open a project</source>
        <translation>프로젝트 열기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="93"/>
        <source>Save the project</source>
        <translation>프로젝트 저장</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="94"/>
        <source>Save the project as…</source>
        <translation>프로젝트 다른 이름으로 저장…</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="95"/>
        <source>Cancel the active drawing tool</source>
        <translation>활성 그리기 도구 취소</translation>
    </message>
</context>
<context>
    <name>StrainFieldSelector3D</name>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="51"/>
        <source>U — displacement along the world X axis (left camera)</source>
        <translation>U — 월드 좌표계 X축 방향 변위(왼쪽 카메라)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="52"/>
        <source>V — displacement along the world Y axis (left camera)</source>
        <translation>V — 월드 좌표계 Y축 방향 변위(왼쪽 카메라)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="53"/>
        <source>W — displacement along the world Z axis (left camera)</source>
        <translation>W — 월드 좌표계 Z축 방향 변위(왼쪽 카메라)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="54"/>
        <source>|D| — displacement magnitude</source>
        <translation>|D| — 변위 크기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="55"/>
        <source>∂w/∂x — out-of-plane slope along the strain frame&apos;s x axis</source>
        <translation>∂w/∂x — 변형률 좌표계 x축 방향의 면외 기울기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="56"/>
        <source>∂w/∂y — out-of-plane slope along the strain frame&apos;s y axis</source>
        <translation>∂w/∂y — 변형률 좌표계 y축 방향의 면외 기울기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="59"/>
        <source>εxx — normal strain along the strain frame&apos;s x axis</source>
        <translation>εxx — 변형률 좌표계 x축 방향의 수직 변형률</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="60"/>
        <source>εyy — normal strain along the strain frame&apos;s y axis</source>
        <translation>εyy — 변형률 좌표계 y축 방향의 수직 변형률</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="61"/>
        <source>εxy — in-plane shear strain (tensor component)</source>
        <translation>εxy — 면내 전단 변형률(텐서 성분)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="62"/>
        <source>ε₁ — major principal strain (largest in-plane eigenvalue)</source>
        <translation>ε₁ — 최대 주 변형률(면내 최대 고유값)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="63"/>
        <source>ε₂ — minor principal strain (smallest in-plane eigenvalue)</source>
        <translation>ε₂ — 최소 주 변형률(면내 최소 고유값)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="64"/>
        <source>γ max — maximum shear strain, (ε₁ − ε₂) / 2</source>
        <translation>γ max — 최대 전단 변형률, (ε₁ − ε₂) / 2</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="65"/>
        <source>von Mises — equivalent strain (plane-stress invariant)</source>
        <translation>von Mises — 등가 변형률(평면 응력 불변량)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="71"/>
        <source>Displacement</source>
        <translation>변위</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="72"/>
        <source>Slope</source>
        <translation>기울기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_field_selector.py" line="73"/>
        <source>Strain</source>
        <translation>변형률</translation>
    </message>
</context>
<context>
    <name>StrainNavigator3D</name>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="52"/>
        <source>Previous frame (←)</source>
        <translation>이전 프레임 (←)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="59"/>
        <location filename="../../gui/widgets/strain_navigator.py" line="128"/>
        <source>Play animation (Space)</source>
        <translation>애니메이션 재생 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="66"/>
        <source>Next frame (→)</source>
        <translation>다음 프레임 (→)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="75"/>
        <source>Playback speed (frames per second). Default 2 fps.</source>
        <translation>재생 속도(초당 프레임). 기본 2 fps.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="79"/>
        <location filename="../../gui/widgets/strain_navigator.py" line="198"/>
        <source>FRAME 0/0</source>
        <translation>프레임 0/0</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="181"/>
        <source>Pause animation (Space)</source>
        <translation>애니메이션 일시정지 (Space)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_navigator.py" line="196"/>
        <source>FRAME {0}/{1}</source>
        <translation>프레임 {0}/{1}</translation>
    </message>
</context>
<context>
    <name>StrainParamPanel3D</name>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="82"/>
        <source>Side length, in pixels, of the square window around each node used to fit the local displacement gradient (the virtual strain gauge).

• Larger window → smoother strain, lower spatial resolution.
• Smaller window → sharper strain, more noise.
• Must span at least 3×3 nodes: use ≥ 2 × node spacing + 1 px.</source>
        <translation>각 노드 주변에서 국소 변위 구배를 피팅하는 정사각형 윈도우의 한 변 길이(픽셀, 가상 변형률 게이지).

• 윈도우가 클수록 → 변형률이 부드러워지고 공간 분해능은 낮아집니다.
• 윈도우가 작을수록 → 변형률이 선명해지고 노이즈가 커집니다.
• 최소 3×3 노드를 포함해야 합니다: ≥ 2 × 노드 간격 + 1 px 를 사용하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="90"/>
        <source>Strain window</source>
        <translation>VSG 윈도우</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="102"/>
        <source>Number of mesh nodes per axis inside the square strain window — the local plane fit uses every valid node in it. The mm size maps the pixel window through the median 3D spacing of adjacent nodes on the reference surface.</source>
        <translation>정사각형 변형률 윈도우 안에서 각 축 방향으로 포함되는 메시 노드 수 — 국소 평면 피팅은 윈도우 안의 모든 유효 노드를 사용합니다. mm 크기는 기준 표면에서 인접 노드 간 3D 간격의 중앙값으로 픽셀 윈도우를 환산한 것입니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="120"/>
        <source>Green-Lagrange (default)</source>
        <translation>Green-Lagrange(기본)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="121"/>
        <source>Infinitesimal</source>
        <translation>미소 변형률</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="125"/>
        <source>Almansi (Eulerian, true tensor)</source>
        <translation>Almansi(오일러, 참 텐서)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="129"/>
        <source>Finite-strain measure derived from the SAME displacement-
gradient fit, in the same tangent frame:
Green-Lagrange E = ½(FᵀF − I) — finite strain, reference
configuration (default).
Infinitesimal e = ½(∇u + ∇uᵀ) — small-strain linearization.
Almansi (Eulerian, true tensor) e = ½(I − F⁻ᵀF⁻¹) — the EXACT
finite-strain tensor in the deformed configuration. This is NOT
the 2D app&apos;s linearized per-axis &apos;Eulerian-Almansi&apos; formula
(1/(1−∂u/∂x)−1, …), which differs by ~22% at 10% strain.</source>
        <translation>동일한 변위 기울기 피팅에서 동일한 접평면 좌표계로 유도되는 유한 변형률 척도:
Green-Lagrange E = ½(FᵀF − I) — 기준 배치의 유한 변형률(기본).
Infinitesimal e = ½(∇u + ∇uᵀ) — 소변형 선형화.
Almansi(오일러, 참 텐서) e = ½(I − F⁻ᵀF⁻¹) — 변형 배치의 정확한
유한 변형률 텐서. 이는 2D 앱의 선형화된 축별 'Euler-Almansi' 공식
(1/(1−∂u/∂x)−1, …)이 아니며, 10% 변형률에서 약 22% 차이가 납니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="140"/>
        <source>Strain type</source>
        <translation>변형률 유형</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="149"/>
        <source>Hides low-confidence strain near invalid or missing nodes, where
the strain window loses support on one side and the local plane
fit becomes unreliable.
Coefficient × window radius = width of the trimmed band (in px,
on the reference grid).
0.00 = keep every node (no trimming) · 0.70 = recommended ·
1.00 = strictest. Displacement is never affected.</source>
        <translation>무효 또는 누락된 노드 근처의 저신뢰도 변형률을 숨깁니다.
이 위치에서는 변형률 창이 한쪽 지지대를 잃어 국소 평면 피팅을
신뢰할 수 없게 됩니다.
계수 × 창 반경 = 잘라내는 띠의 폭(기준 그리드 픽셀).
0.00 = 모든 노드 유지(잘라내기 없음) · 0.70 = 권장 · 1.00 = 가장 엄격.
변위에는 영향이 없습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="162"/>
        <source>Trim low-confidence edges</source>
        <translation>저신뢰도 가장자리 잘라내기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="176"/>
        <source>Fill gaps in the ROI</source>
        <translation>ROI 내 빈 곳 채우기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="180"/>
        <source>Interpolates the reference position and displacement of every
ROI node without a measured point (smooth interpolation inside
the measured area, thin-plate spline at its rim) before the
strain fit, so every ROI node gets a strain value.
Filled nodes are interpolated, not measured; the export marks
them (strain_filled). Displacement is never changed.</source>
        <translation>변형률 피팅 전에 측정점이 없는 각 ROI 노드의 기준 위치와 변위를
보간합니다(측정 영역 내부는 매끄러운 보간, 가장자리는 박판 스플라인).
따라서 모든 ROI 노드가 변형률 값을 갖습니다.
채워진 노드는 측정값이 아니라 보간값이며,
내보내기에서 표시됩니다(strain_filled). 변위는 바뀌지 않습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="205"/>
        <source>Off</source>
        <translation>끔</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="206"/>
        <source>Light (σ = 0.5 × step)</source>
        <translation>약함 (σ = 0.5 × step)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="207"/>
        <source>Medium (σ = 1 × step)</source>
        <translation>중간 (σ = 1 × step)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="208"/>
        <source>Strong (σ = 2 × step) ⚠</source>
        <translation>강함 (σ = 2 × step) ⚠</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="214"/>
        <source>Gaussian smoothing of the displacement field before the gradient fit.
σ is the kernel width; step = DIC node spacing.
  Light  (0.5 × step): subtle, preserves fine features.
  Medium (1 × step): balanced, for noisy data.
  Strong (2 × step) ⚠: aggressive, may blur real gradients.</source>
        <translation>구배 피팅 전에 변위장에 가우시안 평활화를 적용합니다.
σ 는 커널 폭, step = DIC 노드 간격.
  약함 (0.5 × step): 미세, 세부 특징 보존.
  중간 (1 × step): 균형, 노이즈 데이터에 적합.
  강함 (2 × step) ⚠: 강력, 실제 구배가 흐려질 수 있음.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="221"/>
        <source>Strain field smoothing</source>
        <translation>변형률장 평활화</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="225"/>
        <source>Surface tangent plane</source>
        <translation>표면 접평면</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="226"/>
        <source>Left camera frame</source>
        <translation>왼쪽 카메라 좌표계</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="227"/>
        <source>Custom (3 points)</source>
        <translation>사용자 지정 (3점)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="230"/>
        <source>Per-node tangent plane fitted to the reference surface: z is the surface normal pointing toward the camera, x is the left-camera +X projected onto the plane, y = z × x. The right default for curved specimens.</source>
        <translation>참조 표면에 노드별로 피팅한 접평면: z 는 카메라를 향하는 표면 법선, x 는 왼쪽 카메라 +X 의 평면 투영, y = z × x. 곡면 시편에 적합한 기본값입니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="236"/>
        <source>Report strain in the fixed left-camera (world) axes. Meaningful for flat specimens aligned with the image plane.</source>
        <translation>고정된 왼쪽 카메라(월드) 축에서 변형률을 보고합니다. 이미지 평면과 정렬된 평판 시편에 유효합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="240"/>
        <source>A fixed specimen frame built from 3 picked points on the reference image: Origin, a point along +X, and a point on the +Y side.</source>
        <translation>참조 이미지에서 선택한 3점으로 구성되는 고정 시편 좌표계: 원점, +X 방향의 점, +Y 쪽의 점.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="258"/>
        <source>Coordinate system</source>
        <translation>좌표계</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="263"/>
        <source>Pick 3 points…</source>
        <translation>3점 선택…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="268"/>
        <source>Click three points on the reference image: the Origin, a point along +X, then a point on the +Y side. Each click snaps to the nearest valid mesh node. Enabled only for Custom (3 points).</source>
        <translation>기준 이미지에서 세 점을 클릭하세요: 원점, +X 방향의 점, +Y 쪽의 점. 각 클릭은 가장 가까운 유효 메시 노드에 스냅됩니다. '사용자 지정(3점)'에서만 사용할 수 있습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="326"/>
        <source>Trimmed: {0} nodes ({1}%)</source>
        <translation>잘라냄: 노드 {0}개 ({1}%)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="334"/>
        <source>Crack-aware: ROI barrier honored (mesh, strain, render)</source>
        <translation>균열 인식: ROI 배리어 반영(메시·변형률·렌더링)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="424"/>
        <source>Strain window ≈ {0}×{1} nodes</source>
        <translation>VSG 윈도우 ≈ {0}×{1} 노드</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="428"/>
        <source>≈ {0} × {1} mm</source>
        <translation>≈ {0} × {1} mm</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_param_panel.py" line="438"/>
        <source>⚠ Window radius ({0} px) &lt; node spacing ({1} px); the plane fit needs a 3×3 node gauge. Use ≥ {2} px.</source>
        <translation>⚠ 윈도우 반경({0} px) &lt; 노드 간격({1} px); 평면 피팅에는 3×3 노드 게이지가 필요합니다. ≥ {2} px 를 사용하세요.</translation>
    </message>
</context>
<context>
    <name>StrainRenderMixin</name>
    <message>
        <location filename="../../gui/strain_canvas.py" line="245"/>
        <source>Could not draw the overlay: {0}</source>
        <translation>오버레이를 그릴 수 없습니다: {0}</translation>
    </message>
</context>
<context>
    <name>StrainRigidMotionMixin</name>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="59"/>
        <source>RIGID MOTION</source>
        <translation>강체 운동</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="82"/>
        <source>Run 3D analysis first — no results to post-process.</source>
        <translation>먼저 3D 분석을 실행하세요 — 후처리할 결과가 없습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="105"/>
        <source>Rigid motion not removed: {0}</source>
        <translation>강체 운동을 제거하지 않음: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="147"/>
        <source>Fit region: all valid points</source>
        <translation>피팅 영역: 모든 유효 점</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="149"/>
        <source>Fit region: drawn</source>
        <translation>피팅 영역: 그림</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="151"/>
        <source>Fit region: drawn ({0} nodes)</source>
        <translation>피팅 영역: 그림({0}개 노드)</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="154"/>
        <source>Rigid motion is not removed.</source>
        <translation>강체 운동을 제거하지 않습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="157"/>
        <source>Removed ({0}), fitted on {1} points.</source>
        <translation>제거됨({0}), {1}개 점으로 피팅.</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="162"/>
        <source>the fit region does not cover this run</source>
        <translation>피팅 영역이 이번 분석을 덮지 않습니다</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="163"/>
        <source>Not removed: {0}</source>
        <translation>제거되지 않음: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="165"/>
        <source>It will be removed once the analysis has run.</source>
        <translation>분석을 실행하면 제거됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="166"/>
        <source>Not fitted on this frame: {0}</source>
        <translation>이 프레임은 피팅되지 않음: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_rigid_motion.py" line="169"/>
        <source>⚠ Rigid-motion setting changed -- click Compute Strain</source>
        <translation>⚠ 강체 운동 설정이 변경됨 — 「변형률 계산」을 클릭하세요</translation>
    </message>
</context>
<context>
    <name>StrainVizPanel3D</name>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="35"/>
        <source>Show on deformed frame</source>
        <translation>변형 프레임에 표시</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="39"/>
        <source>When checked, overlay results on the deformed (current) frame instead of the reference frame</source>
        <translation>체크하면 결과를 기준 프레임 대신 변형(현재) 프레임에 겹쳐 표시합니다</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="49"/>
        <source>Colormap for the strain overlay. Default turbo; pick RdBu_r or coolwarm for signed strain centered on zero.</source>
        <translation>변형률 오버레이의 컬러맵. 기본값 turbo. 0 중심의 부호 있는 변형률에는 RdBu_r 또는 coolwarm을 선택하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="53"/>
        <source>Colormap</source>
        <translation>색상 맵</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="55"/>
        <source>Auto range</source>
        <translation>자동 범위</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="59"/>
        <source>Rescale the color range to each frame&apos;s data range (2–98 percentile of the visible values). Default on; uncheck to type fixed Min/Max bounds that hold across frames.</source>
        <translation>각 프레임의 데이터 범위에 맞춰 색상 범위를 다시 조정합니다(표시 값의 2–98 백분위수). 기본 켜짐; 체크를 해제하면 모든 프레임에 유지되는 고정 최소/최대 값을 입력할 수 있습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="74"/>
        <source>Lower color-range bound (only with Auto range off)</source>
        <translation>색상 범위 하한(자동 범위가 꺼져 있을 때만)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="75"/>
        <source>Upper color-range bound (only with Auto range off)</source>
        <translation>색상 범위 상한(자동 범위가 꺼져 있을 때만)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="82"/>
        <source>Min</source>
        <translation>최소</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="84"/>
        <source>Max</source>
        <translation>최대</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="93"/>
        <source>Overlay opacity (0 = transparent, 100 = opaque)</source>
        <translation>오버레이 불투명도(0 = 투명, 100 = 불투명)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_viz_panel.py" line="94"/>
        <source>Opacity</source>
        <translation>불투명도</translation>
    </message>
</context>
<context>
    <name>StrainWindow3D</name>
    <message>
        <location filename="../../gui/strain_window.py" line="115"/>
        <source>Strain Post-Processing</source>
        <translation>변형률 후처리</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="156"/>
        <source>STRAIN PARAMETERS</source>
        <translation>변형률 매개변수</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="166"/>
        <source>Compute Strain</source>
        <translation>변형률 계산</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="172"/>
        <source>Export Results</source>
        <translation>결과 내보내기</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="176"/>
        <location filename="../../gui/strain_window.py" line="694"/>
        <source>Export displacement and strain results to NPZ / MAT / CSV</source>
        <translation>변위 및 변형률 결과를 NPZ / MAT / CSV로 내보내기</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="195"/>
        <source>Cancel</source>
        <translation>취소</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="197"/>
        <source>Stop the strain computation at the next frame.</source>
        <translation>다음 프레임에서 변형률 계산을 중지합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="206"/>
        <source>FIELD</source>
        <translation>표시 필드</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="212"/>
        <source>VISUALIZATION</source>
        <translation>시각화</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="216"/>
        <source>LOG</source>
        <translation>로그</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="339"/>
        <source>Computation Running</source>
        <translation>계산 실행 중</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="340"/>
        <source>A strain computation is running — cancel it and close?</source>
        <translation>변형률 계산이 실행 중입니다 — 취소하고 닫을까요?</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="345"/>
        <source>Yes</source>
        <translation>예</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="346"/>
        <source>No</source>
        <translation>아니요</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="406"/>
        <location filename="../../gui/strain_window.py" line="473"/>
        <location filename="../../gui/strain_window.py" line="588"/>
        <source>Strain compute failed: {0}</source>
        <translation>변형률 계산 실패: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="418"/>
        <location filename="../../gui/strain_window.py" line="550"/>
        <source>Run 3D analysis first — no results to post-process.</source>
        <translation>먼저 3D 분석을 실행하세요 — 후처리할 결과가 없습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="421"/>
        <location filename="../../gui/strain_window.py" line="562"/>
        <location filename="../../gui/strain_window.py" line="590"/>
        <source>Click Origin, then +X, then +Y on the image</source>
        <translation>이미지에서 원점, +X, +Y 순서로 클릭하세요</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="429"/>
        <source>Computing strain…</source>
        <translation>변형률 계산 중…</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="446"/>
        <source>Cancelling…</source>
        <translation>취소하는 중…</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="451"/>
        <source>Computing strain… {0}%</source>
        <translation>변형률 계산 중… {0}%</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="464"/>
        <source>Complete</source>
        <translation>완료</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="478"/>
        <source>Strain computation cancelled.</source>
        <translation>변형률 계산이 취소되었습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="483"/>
        <source>Strain computation complete.</source>
        <translation>변형률 계산 완료.</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="488"/>
        <source>⚠ Params changed -- click Compute Strain</source>
        <translation>⚠ 매개변수가 변경됨 — 「변형률 계산」을 클릭하세요</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="573"/>
        <source>No valid point near the click — pick on the result field</source>
        <translation>클릭한 곳 근처에 유효한 점이 없습니다 — 결과 필드 위에서 고르세요</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="581"/>
        <location filename="../../gui/strain_window.py" line="598"/>
        <source>Picked {0}/3 points</source>
        <translation>{0}/3 점 선택됨</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="600"/>
        <source>x→{0}  y→{1}  z→{2}</source>
        <translation>x→{0}  y→{1}  z→{2}</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="611"/>
        <source>O</source>
        <translation>O</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="611"/>
        <source>+X</source>
        <translation>+X</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="611"/>
        <source>+Y</source>
        <translation>+Y</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="679"/>
        <source>Run a 3D analysis first — strain needs displacement results.</source>
        <translation>먼저 3D 분석을 실행하세요 — 변형률에는 변위 결과가 필요합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="683"/>
        <source>Pick the 3 specimen-frame points first (Origin, +X, +Y).</source>
        <translation>먼저 시편 좌표계의 3점(원점, +X, +Y)을 선택하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="688"/>
        <source>Compute Green-Lagrange surface strain from the displacement field with the parameters above.</source>
        <translation>위의 매개변수로 변위장에서 Green-Lagrange 표면 변형률을 계산합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/strain_window.py" line="698"/>
        <source>Run an analysis first — there are no results yet.</source>
        <translation>먼저 분석을 실행하세요 — 아직 결과가 없습니다.</translation>
    </message>
</context>
<context>
    <name>UnitsSection3D</name>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="37"/>
        <source>Display unit for displacement and velocity values (colorbar,
3D scalar bar). Display only — the data and every export stay
in millimetres. Strain is dimensionless and unaffected.</source>
        <translation>변위·속도 값의 표시 단위(컬러바, 3D 스칼라 바).
표시에만 적용 — 데이터와 모든 내보내기는 밀리미터를 유지합니다.
변형률은 무차원이라 영향이 없습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="42"/>
        <source>Display unit</source>
        <translation>표시 단위</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="49"/>
        <source>not set (per frame)</source>
        <translation>설정 안 함(프레임당)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="54"/>
        <source>Acquisition frame rate. Used only by the Velocity field:
velocity = |D(k) − D(k−1)| × frame rate, shown in the
display unit per second. Leave it at &apos;not set&apos; to see the
velocity per frame.</source>
        <translation>촬영 프레임 속도. 속도 필드에만 사용됩니다:
속도 = |D(k) − D(k−1)| × 프레임 속도, 표시 단위/초로
나타냅니다. '설정 안 함'으로 두면 속도를
프레임당으로 봅니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/units_section.py" line="60"/>
        <source>Frame rate</source>
        <translation>프레임 속도</translation>
    </message>
</context>
<context>
    <name>View3D</name>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="156"/>
        <source>3D view — run an analysis to see the reconstructed surface.</source>
        <translation>3D 보기 — 분석을 실행하면 재구성된 표면이 표시됩니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="226"/>
        <location filename="../../gui/widgets/view3d.py" line="362"/>
        <source>3D view unavailable: {0}</source>
        <translation>3D 보기를 사용할 수 없습니다: {0}</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="310"/>
        <source>Starting the 3D view…</source>
        <translation>3D 보기를 시작하는 중…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="367"/>
        <source>No valid 3D points in this frame — nothing to display.</source>
        <translation>이 프레임에는 유효한 3D 점이 없습니다 — 표시할 내용이 없습니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="409"/>
        <source>Save 3D view image</source>
        <translation>3D 뷰 이미지 저장</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="411"/>
        <source>PNG image (*.png)</source>
        <translation>PNG 이미지 (*.png)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d.py" line="419"/>
        <source>Could not save the image: {0}</source>
        <translation>이미지를 저장할 수 없음: {0}</translation>
    </message>
</context>
<context>
    <name>View3DTab</name>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="76"/>
        <source>Field</source>
        <translation>필드</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="88"/>
        <source>Colormap</source>
        <translation>색상 맵</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="97"/>
        <source>Resolution</source>
        <translation>해상도</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="110"/>
        <source>Auto range</source>
        <translation>자동 범위</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="113"/>
        <source>Like the 3D view: each frame&apos;s 2–98 percentile of the values inside the ROI. Untick to use a fixed Min/Max for every frame.</source>
        <translation>3D 뷰와 같이 각 프레임에서 ROI 안 값의 2–98 백분위수를 사용합니다. 체크를 해제하면 모든 프레임에 고정 최소/최대 값을 사용합니다.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="120"/>
        <source>Min</source>
        <translation>최소</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="126"/>
        <source>Max</source>
        <translation>최대</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="139"/>
        <source>Frame sequence</source>
        <translation>프레임 시퀀스</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="142"/>
        <source>Per-frame image sequence (PNG)</source>
        <translation>프레임별 이미지 시퀀스(PNG)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="147"/>
        <source>Animation</source>
        <translation>애니메이션</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="154"/>
        <source>Frames per second</source>
        <translation>초당 프레임 수</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="161"/>
        <source>Frame step</source>
        <translation>프레임 간격</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="175"/>
        <source>Turntable</source>
        <translation>턴테이블</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="180"/>
        <source>Turntable (360° orbit at frame {0})</source>
        <translation>턴테이블 (프레임 {0}에서 360° 회전)</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="183"/>
        <source>Orbit frames</source>
        <translation>회전 프레임 수</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="208"/>
        <source>Export 3D View</source>
        <translation>3D 뷰 내보내기</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="266"/>
        <source>GIF timing has 1/100 s steps: {0} fps will play at {1} fps. Choose MP4 for faster playback.</source>
        <translation>GIF의 프레임 간격은 1/100초 단위입니다: {0} fps는 {1} fps로 재생됩니다. 더 빠른 재생에는 MP4를 선택하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="279"/>
        <source>Choose an output folder first.</source>
        <translation>먼저 출력 폴더를 선택하세요.</translation>
    </message>
    <message>
        <location filename="../../gui/dialogs/export_tabs/view3d_tab.py" line="285"/>
        <source>Nothing selected to export.</source>
        <translation>내보낼 항목이 선택되지 않았습니다.</translation>
    </message>
</context>
<context>
    <name>View3DToolbar</name>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="54"/>
        <source>Reset</source>
        <translation>재설정</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="54"/>
        <source>Back to the view from the left camera, framed</source>
        <translation>왼쪽 카메라 시점으로 돌아가 다시 맞춤</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="55"/>
        <source>Camera</source>
        <translation>카메라</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="55"/>
        <source>Look from the left camera (as in the images)</source>
        <translation>왼쪽 카메라에서 보기(이미지와 같은 방향)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="56"/>
        <source>Normal</source>
        <translation>정면</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="56"/>
        <source>Look straight at the specimen surface</source>
        <translation>시편 표면을 정면으로 보기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="57"/>
        <source>Side</source>
        <translation>측면</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="57"/>
        <source>Edge-on: the out-of-plane profile</source>
        <translation>옆에서: 면외 윤곽</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="58"/>
        <source>Iso</source>
        <translation>등각</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="58"/>
        <source>Oblique view of the specimen</source>
        <translation>시편의 비스듬한 보기</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="67"/>
        <source>Save image…</source>
        <translation>이미지 저장…</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="68"/>
        <source>Save the 3D view as a PNG image</source>
        <translation>3D 뷰를 PNG 이미지로 저장</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="76"/>
        <source>Deformation ×</source>
        <translation>변형 배율 ×</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="82"/>
        <source>Exaggerate the displacement in the 3D geometry (reference shape plus
factor × displacement) so a micron-scale change is visible. The
colours always show the true values.</source>
        <translation>3D 형상에서 변위를 과장합니다(기준 형상 +
배율 × 변위). 마이크론 단위 변화도 보입니다.
색은 항상 실제 값을 나타냅니다.</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="91"/>
        <source>Auto</source>
        <translation>자동</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="92"/>
        <source>Pick a factor that makes the change visible</source>
        <translation>변화가 보이는 배율을 자동 선택</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="97"/>
        <source>Out-of-plane only</source>
        <translation>면외만</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="99"/>
        <source>Exaggerate only the displacement along the specimen normal
(in-plane noise stays at true scale)</source>
        <translation>시편 법선 방향 변위만 과장
(면내 노이즈는 실제 크기 유지)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="105"/>
        <source>Reference shape</source>
        <translation>기준 형상</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="105"/>
        <source>Show the frame-1 surface as a wireframe</source>
        <translation>프레임 1 표면을 와이어프레임으로 표시</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="108"/>
        <source>Cameras</source>
        <translation>카메라</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="108"/>
        <source>Show the two camera frusta (zooms the view out)</source>
        <translation>두 카메라의 절두체 표시(뷰가 축소됨)</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="111"/>
        <source>Shading</source>
        <translation>음영</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/view3d_toolbar.py" line="112"/>
        <source>Light the surface so its shape reads; off shows the exact colormap colours</source>
        <translation>표면에 조명을 주어 형상이 보이게; 끄면 정확한 컬러맵 색</translation>
    </message>
</context>
<context>
    <name>ZoomBar</name>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="81"/>
        <source>Fit</source>
        <extracomment>The rigid-motion fit region&apos;s fill (amber), distinct from the blue ROI.</extracomment>
        <translation>맞춤</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="82"/>
        <source>Fit image to viewport</source>
        <translation>이미지를 뷰포트에 맞춤</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="89"/>
        <source>Current zoom — click to reset to 100% (1:1 pixels).
Wheel: zoom · Right/middle drag: pan · Space: pan mode</source>
        <translation>현재 확대율 — 클릭하면 100%(1:1 픽셀)로 재설정됩니다.
휠: 확대/축소 · 오른쪽/가운데 드래그: 이동 · 스페이스: 이동 모드</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="95"/>
        <source>Zoom in</source>
        <translation>확대</translation>
    </message>
    <message>
        <location filename="../../gui/widgets/strain_support.py" line="99"/>
        <source>Zoom out</source>
        <translation>축소</translation>
    </message>
</context>
<context>
    <name>dialog</name>
    <message>
        <location filename="../../gui/dialogs/about_dialog.py" line="24"/>
        <source>Close</source>
        <translation>닫기</translation>
    </message>
</context>
</TS>
