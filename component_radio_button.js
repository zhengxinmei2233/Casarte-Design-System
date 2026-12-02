document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('component_radio_button');
    if (!container) return;

    container.innerHTML = `
        <style>
            @font-face {
                font-family: 'FZFangJHJW';
                src: url('assets/fonts/FZFangJunHeiS-Medium.ttf') format('truetype'),
                     url('assets/fonts/FZFangJHJW.ttf') format('truetype');
                font-weight: 400;
                font-style: normal;
                font-display: swap;
            }
            .btn-custom-font {
                font-family: 'FZFangJHJW', sans-serif;
                font-weight: 400;
                font-stretch: normal;
                -webkit-font-smoothing: antialiased;
            }
            .spec-table {
                width: 100%;
                border-collapse: collapse;
                min-width: 650px;
            }
            .spec-table th, .spec-table td {
                padding: 16px 20px;
                text-align: left;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
                vertical-align: middle;
                word-break: break-word;
            }
            .spec-table th {
                font-size: 12px;
                letter-spacing: 0.05em;
                color: #9CA3AF;
                background: rgba(255, 255, 255, 0.03);
                white-space: nowrap;
            }
            .spec-table td {
                font-size: 14px;
                color: #D1D5DB;
            }
            .spec-table tr:last-child td {
                border-bottom: 0;
            }
            .table-wrap {
                overflow-x: auto;
                width: 100%;
            }

            /* ===== 基础单选：默认 / 选中 / 悬停 ===== */
            /* 悬停：26px 圆形底盘，仅 #807262 / 60% 填充，无描边 */
            .cs-basic-radio:hover .cs-basic-disc {
                background-color: rgba(128, 114, 98, 0.6);
            }
            .cs-basic-radio:hover .cs-basic-ring {
                border-color: #E9BD85;
            }
            .cs-basic-radio:hover .cs-basic-label {
                color: #E9BD85;
            }
            .cs-basic-radio .cs-basic-dot {
                display: none;
            }
            .cs-basic-radio.is-selected .cs-basic-dot {
                display: block;
            }
            .cs-basic-radio.is-selected .cs-basic-ring {
                border-color: #E9BD85;
            }
            /* 已选中项：常态白字加粗 */
            .cs-basic-radio.is-selected .cs-basic-label {
                color: #FFFFFF;
                font-weight: 700;
            }
            /* 已选中项悬停时转浅金色 */
            .cs-basic-radio.is-selected:hover .cs-basic-label {
                color: #E9BD85;
            }

            /* ===== 按钮式单选：默认 / 选中 / 鼠标悬停 ===== */
            #interactive-button-radio .cs-radio-btn {
                background: transparent;
                border: 1.6px solid #F5F5F7;
                color: #FFFFFF;
                transition: all 0.2s ease;
            }
                        #interactive-button-radio .cs-radio-btn:hover {
                background: rgba(128, 114, 98, 0.6);
                border-color: #E9BD85;
                color: #E9BD85;
            }

            #interactive-button-radio .cs-radio-btn.is-checked {
                background: rgba(128, 114, 98, 0.6);
                border-color: transparent;
            }
            /* 已选中项悬停：金边 + 浅金文字 */
            #interactive-button-radio .cs-radio-btn.is-checked:hover {
                border-color: #E9BD85;
                color: #E9BD85;
            }
            #interactive-button-radio .cs-radio-btn .cs-radio-ring {
                border-color: #F5F5F7;
            }
            #interactive-button-radio .cs-radio-btn.is-checked .cs-radio-ring,
            #interactive-button-radio .cs-radio-btn:hover .cs-radio-ring {
                border-color: #E9BD85;
            }
            #interactive-button-radio .cs-radio-btn .cs-radio-dot {
                background-color: #E9BD85;
            }
            #interactive-button-radio .cs-radio-btn .cs-radio-dot.is-hidden {
                display: none;
            }
        </style>

        <div class="space-y-20">

            <!-- ================= 01 概览 ================= -->
            <section id="module-overview" class="space-y-10">
                <div class="flex items-baseline gap-4">
                    <span class="module-num text-3xl text-[#E9BD85]">01</span>
                    <div>
                        <h2 class="text-2xl md:text-3xl font-bold text-white btn-custom-font" data-i18n-zh="单选按钮概览" data-i18n-en="Overview & When to Use">单选按钮概览</h2>
                        <p class="text-sm text-gray-300 mt-1.5 leading-relaxed btn-custom-font" data-i18n-zh="单选框是用于在一组互斥选项中让用户选择唯一答案的交互组件。卡萨帝多终端统一提供清晰的选中与未选中视觉反馈及颜色语义规范。" data-i18n-en="A radio button is an interactive component that allows the user to select a single option from a set of mutually exclusive choices.">单选框是用于在一组互斥选项中让用户选择唯一答案的交互组件。卡萨帝多终端统一提供清晰的选中与未选中视觉反馈及颜色语义规范。</p>
                    </div>
                </div>

                <div class="w-full aspect-[1364/442] bg-black/30 border border-white/5 flex items-center justify-center p-8 overflow-hidden rounded-none">
                    <img src="assets/component_radio_button/component_radio_button-1.png" alt="component_radio_button-1" class="w-[80%] h-[80%] object-contain">
                </div>
            </section>

            <hr class="border-t border-gray-800">

            <!-- ================= 02 状态与样式 ================= -->
            <section id="module-status-style" class="space-y-10">
                <div class="flex items-baseline gap-4">
                    <span class="module-num text-3xl text-[#E9BD85]">02</span>
                    <div>
                        <h2 class="text-2xl md:text-3xl font-bold text-white btn-custom-font" data-i18n-zh="状态与样式" data-i18n-en="States & Styles">状态与样式</h2>
                        <p class="text-sm text-gray-300 mt-1.5 leading-relaxed btn-custom-font" data-i18n-zh="选中状态和可用状态分别表达。单选框没有半选态，也不能通过再次点击清空；需要“无”时将其设为明确选项。" data-i18n-en="Selection state and availability state are expressed separately. Radio buttons have no indeterminate state and cannot be cleared by clicking again; provide an explicit 'None' option when needed.">选中状态和可用状态分别表达。单选框没有半选态，也不能通过再次点击清空；需要“无”时将其设为明确选项。</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <!-- 默认：白色圆环 + 白色文字 -->
                    <div class="gallery-panel p-6 space-y-4 rounded-none border border-white/5 bg-black/30">
                        <div class="text-xs text-gray-400 font-mono tracking-wider btn-custom-font" data-i18n-zh="默认" data-i18n-en="Default">默认</div>
                        <div class="flex items-center gap-3 py-2">
                            <div class="w-9 h-9 flex items-center justify-center">
                                <div class="w-5 h-5 rounded-full border-2 border-[#F5F5F7] flex items-center justify-center"></div>
                            </div>
                            <span class="text-sm text-white btn-custom-font" data-i18n-zh="示例选项" data-i18n-en="Sample Option">示例选项</span>
                        </div>
                    </div>
                    <!-- 选中：金色圆环 + 金色内点 + 白色文字 -->
                    <div class="gallery-panel p-6 space-y-4 rounded-none border border-white/5 bg-black/30">
                        <div class="text-xs text-gray-400 font-mono tracking-wider btn-custom-font" data-i18n-zh="选中" data-i18n-en="Selected">选中</div>
                        <div class="flex items-center gap-3 py-2">
                            <div class="w-9 h-9 flex items-center justify-center">
                                <div class="w-5 h-5 rounded-full border-2 border-[#E9BD85] flex items-center justify-center">
                                    <div class="w-2.5 h-2.5 bg-[#E9BD85] rounded-full"></div>
                                </div>
                            </div>
                            <span class="text-sm text-white btn-custom-font" data-i18n-zh="示例选项" data-i18n-en="Sample Option">示例选项</span>
                        </div>
                    </div>
                    <!-- 悬停示意：26px 圆形底盘（#807262 / 60%，无描边）+ 金色圆环 + 金色文字 -->
                    <div class="gallery-panel p-6 space-y-4 rounded-none border border-white/5 bg-black/30">
                        <div class="text-xs text-gray-400 font-mono tracking-wider btn-custom-font" data-i18n-zh="悬停示意" data-i18n-en="Hover">悬停示意</div>
                        <div class="flex items-center gap-3 py-2">
                            <div class="w-9 h-9 flex items-center justify-center">
                                <div class="w-[26px] h-[26px] rounded-full flex items-center justify-center" style="background-color: rgba(128, 114, 98, 0.6);">
                                    <div class="w-5 h-5 rounded-full border-2 border-[#E9BD85] flex items-center justify-center"></div>
                                </div>
                            </div>
                            <span class="text-sm text-[#E9BD85] btn-custom-font" data-i18n-zh="示例选项" data-i18n-en="Sample Option">示例选项</span>
                        </div>
                    </div>
                    <!-- 按下示意：26px 圆形底盘（无描边）+ 金色圆环 + 金色内点 + 浅金文字 -->
                    <div class="gallery-panel p-6 space-y-4 rounded-none border border-white/5 bg-black/30">
                        <div class="text-xs text-gray-400 font-mono tracking-wider btn-custom-font" data-i18n-zh="按下示意" data-i18n-en="Pressed">按下示意</div>
                        <div class="flex items-center gap-3 py-2">
                            <div class="w-9 h-9 flex items-center justify-center">
                                <div class="w-[26px] h-[26px] rounded-full flex items-center justify-center" style="background-color: rgba(128, 114, 98, 0.6);">
                                    <div class="w-5 h-5 rounded-full border-2 border-[#E9BD85] flex items-center justify-center bg-[#2B231D]">
                                        <div class="w-2.5 h-2.5 bg-[#E9BD85] rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                            <span class="text-sm text-[#E9BD85] btn-custom-font" data-i18n-zh="示例选项" data-i18n-en="Sample Option">示例选项</span>
                        </div>
                    </div>
                    <!-- 禁用未选：#666666 圆环 + #666666 文字 -->
                    <div class="gallery-panel p-6 space-y-4 rounded-none border border-white/5 bg-black/30">
                        <div class="text-xs text-gray-400 font-mono tracking-wider btn-custom-font" data-i18n-zh="禁用未选" data-i18n-en="Disabled (Unselected)">禁用未选</div>
                        <div class="flex items-center gap-3 py-2">
                            <div class="w-9 h-9 flex items-center justify-center">
                                <div class="w-5 h-5 rounded-full border-2 border-[#666666] flex items-center justify-center"></div>
                            </div>
                            <span class="text-sm text-[#666666] btn-custom-font" data-i18n-zh="示例选项" data-i18n-en="Sample Option">示例选项</span>
                        </div>
                    </div>
                    <!-- 禁用已选：#666666 圆环 + 内点 + #666666 文字 -->
                    <div class="gallery-panel p-6 space-y-4 rounded-none border border-white/5 bg-black/30">
                        <div class="text-xs text-gray-400 font-mono tracking-wider btn-custom-font" data-i18n-zh="禁用已选" data-i18n-en="Disabled (Selected)">禁用已选</div>
                        <div class="flex items-center gap-3 py-2">
                            <div class="w-9 h-9 flex items-center justify-center">
                                <div class="w-5 h-5 rounded-full border-2 border-[#666666] flex items-center justify-center">
                                    <div class="w-2.5 h-2.5 bg-[#666666] rounded-full"></div>
                                </div>
                            </div>
                            <span class="text-sm text-[#666666] btn-custom-font" data-i18n-zh="示例选项" data-i18n-en="Sample Option">示例选项</span>
                        </div>
                    </div>
                </div>

                <div class="p-4 bg-white/5 border border-white/10 rounded-none text-xs text-gray-300 leading-relaxed btn-custom-font">
                    <span class="text-[#E9BD85] font-bold" data-i18n-zh="提示：" data-i18n-en="Note: ">提示：</span>
                    <span data-i18n-zh="悬停、按下可根据实际场景选用。错误提示放在组下方，说明如何修正；运行锁定需保留已选内点与当前值。" data-i18n-en="Hover and pressed states can be used depending on the scenario. Place error messages below the group with instructions on how to fix them; keep the selected inner dot and current value visible when locked during operation.">悬停、按下可根据实际场景选用。错误提示放在组下方，说明如何修正；运行锁定需保留已选内点与当前值。</span>
                </div>
            </section>

            <hr class="border-t border-gray-800">

            <!-- ================= 03 类型与交互 ================= -->
            <section id="module-type-interaction" class="space-y-10">
                <div class="flex items-baseline gap-4">
                    <span class="module-num text-3xl text-[#E9BD85]">03</span>
                    <div>
                        <h2 class="text-2xl md:text-3xl font-bold text-white btn-custom-font" data-i18n-zh="类型与交互" data-i18n-en="Types & Interaction">类型与交互</h2>
                        <p class="text-sm text-gray-300 mt-1.5 leading-relaxed btn-custom-font" data-i18n-zh="针对基础单选与按钮式单选在智能家电交互上的差异化布局规范。" data-i18n-en="Differentiated layout specifications for standard radio buttons and button-style radio controls in smart appliance interactions.">针对基础单选与按钮式单选在智能家电交互上的差异化布局规范。</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <!-- 基础单选 -->
                    <div class="gallery-panel p-8 space-y-6 rounded-none border border-white/5 bg-black/30">
                        <div class="space-y-2">
                            <h3 class="text-lg font-bold text-white btn-custom-font" data-i18n-zh="基础单选" data-i18n-en="Standard Radio">基础单选</h3>
                            <p class="text-xs text-gray-400 btn-custom-font" data-i18n-zh="短标签横排；整段文字与圆点共同构成点击区域。" data-i18n-en="Short labels arranged horizontally; both the label text and circular indicator form the clickable hit area.">短标签横排；整段文字与圆点共同构成点击区域。</p>
                        </div>
                        <div class="flex items-center gap-8 py-4" id="interactive-basic-radio">
                            <label class="cs-basic-radio flex items-center gap-2.5 cursor-pointer select-none">
                                <input type="radio" name="demo-basic" value="1" class="hidden">
                                <span class="cs-basic-disc w-[26px] h-[26px] rounded-full flex items-center justify-center">
                                    <span class="cs-basic-ring w-5 h-5 rounded-full border-2 border-gray-500 flex items-center justify-center">
                                        <span class="cs-basic-dot w-2.5 h-2.5 bg-[#E9BD85] rounded-full"></span>
                                    </span>
                                </span>
                                <span class="cs-basic-label text-sm text-gray-300 btn-custom-font" data-i18n-zh="1次" data-i18n-en="1x">1次</span>
                            </label>
                            <label class="cs-basic-radio is-selected flex items-center gap-2.5 cursor-pointer select-none">
                                <input type="radio" name="demo-basic" value="2" checked class="hidden">
                                <span class="cs-basic-disc w-[26px] h-[26px] rounded-full flex items-center justify-center">
                                    <span class="cs-basic-ring w-5 h-5 rounded-full border-2 border-gray-500 flex items-center justify-center">
                                        <span class="cs-basic-dot w-2.5 h-2.5 bg-[#E9BD85] rounded-full"></span>
                                    </span>
                                </span>
                                <span class="cs-basic-label text-sm text-gray-300 btn-custom-font" data-i18n-zh="2次" data-i18n-en="2x">2次</span>
                            </label>
                            <label class="cs-basic-radio flex items-center gap-2.5 cursor-pointer select-none">
                                <input type="radio" name="demo-basic" value="3" class="hidden">
                                <span class="cs-basic-disc w-[26px] h-[26px] rounded-full flex items-center justify-center">
                                    <span class="cs-basic-ring w-5 h-5 rounded-full border-2 border-gray-500 flex items-center justify-center">
                                        <span class="cs-basic-dot w-2.5 h-2.5 bg-[#E9BD85] rounded-full"></span>
                                    </span>
                                </span>
                                <span class="cs-basic-label text-sm text-gray-300 btn-custom-font" data-i18n-zh="3次" data-i18n-en="3x">3次</span>
                            </label>
                        </div>
                    </div>

                    <!-- 按钮式单选 -->
                    <div class="gallery-panel p-8 space-y-6 rounded-none border border-white/5 bg-black/30">
                        <div class="space-y-2">
                            <h3 class="text-lg font-bold text-white btn-custom-font" data-i18n-zh="按钮式单选" data-i18n-en="Button Radio">按钮式单选</h3>
                            <p class="text-xs text-gray-400 btn-custom-font" data-i18n-zh="用于短小、同等权重的档位；保持单选语义，窄屏改为纵排。" data-i18n-en="Used for short, equal-weight levels; maintains single-selection semantics and stacks vertically on narrow screens.">用于短小、同等权重的档位；保持单选语义，窄屏改为纵排。</p>
                        </div>
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2" id="interactive-button-radio">
                            <button type="button" data-val="auto" style="width: 100%; aspect-ratio: 254 / 88;" class="cs-radio-btn is-checked text-xs text-center rounded-none flex items-center justify-center gap-2 btn-custom-font">
                                <div class="cs-radio-ring w-4 h-4 rounded-full border-2 flex items-center justify-center"><div class="cs-radio-dot w-2 h-2 rounded-full"></div></div><span data-i18n-zh="自动" data-i18n-en="Auto">自动</span>
                            </button>
                            <button type="button" data-val="low" style="width: 100%; aspect-ratio: 254 / 88;" class="cs-radio-btn text-xs text-center rounded-none flex items-center justify-center gap-2 btn-custom-font">
                                <div class="cs-radio-ring w-4 h-4 rounded-full border-2 flex items-center justify-center"><div class="cs-radio-dot w-2 h-2 rounded-full is-hidden"></div></div><span data-i18n-zh="低" data-i18n-en="Low">低</span>
                            </button>
                            <button type="button" data-val="mid" style="width: 100%; aspect-ratio: 254 / 88;" class="cs-radio-btn text-xs text-center rounded-none flex items-center justify-center gap-2 btn-custom-font">
                                <div class="cs-radio-ring w-4 h-4 rounded-full border-2 flex items-center justify-center"><div class="cs-radio-dot w-2 h-2 rounded-full is-hidden"></div></div><span data-i18n-zh="中" data-i18n-en="Mid">中</span>
                            </button>
                            <button type="button" data-val="high" style="width: 100%; aspect-ratio: 254 / 88;" class="cs-radio-btn text-xs text-center rounded-none flex items-center justify-center gap-2 btn-custom-font">
                                <div class="cs-radio-ring w-4 h-4 rounded-full border-2 flex items-center justify-center"><div class="cs-radio-dot w-2 h-2 rounded-full is-hidden"></div></div><span data-i18n-zh="高" data-i18n-en="High">高</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <hr class="border-t border-gray-800">

            <!-- ================= 04 组成与尺寸 ================= -->
            <section id="module-composition-size" class="space-y-10">
                <div class="flex items-baseline gap-4">
                    <span class="module-num text-3xl text-[#E9BD85]">04</span>
                    <div>
                        <h2 class="text-2xl md:text-3xl font-bold text-white btn-custom-font" data-i18n-zh="组成与尺寸" data-i18n-en="Anatomy & Dimensions">组成与尺寸</h2>
                        <p class="text-sm text-gray-300 mt-1.5 leading-relaxed btn-custom-font" data-i18n-zh="结构由组标题、圆形指示器、选项标签、可选说明和交互热区组成。说明与标签左对齐，多行内容顶对齐；热区之间不得重叠。" data-i18n-en="Composed of a group title, circular indicator, option label, optional description, and touch target. Descriptions align left with labels, multi-line content aligns to top, and touch targets must not overlap.">结构由组标题、圆形指示器、选项标签、可选说明和交互热区组成。说明与标签左对齐，多行内容顶对齐；热区之间不得重叠。</p>
                    </div>
                </div>

                <div class="gallery-panel p-0 overflow-hidden rounded-none border border-white/5 bg-black/30">
                    <div class="table-wrap">
                        <table class="spec-table">
                            <thead>
                                <tr>
                                    <th class="btn-custom-font" data-i18n-zh="要素" data-i18n-en="Element">要素</th>
                                    <th class="btn-custom-font" data-i18n-zh="尺寸规格" data-i18n-en="Dimensions">尺寸规格</th>
                                    <th class="btn-custom-font" data-i18n-zh="应用规则" data-i18n-en="Usage Rules">应用规则</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="font-bold text-white btn-custom-font" data-i18n-zh="指示器" data-i18n-en="Indicator">指示器</td>
                                    <td class="btn-custom-font" data-i18n-zh="外圈：22 × 22 dp；选中内点：12 × 12 dp" data-i18n-en="Outer ring: 22 × 22 dp; Selected inner dot: 12 × 12 dp">外圈：22 × 22 dp；选中内点：12 × 12 dp</td>
                                    <td class="btn-custom-font" data-i18n-zh="选中状态使用实心圆点，避免用勾替代，以免与复选框的多选语义混淆。" data-i18n-en="Use a solid inner dot for the selected state rather than a checkmark to avoid confusion with multi-select checkboxes.">选中状态使用实心圆点，避免用勾替代，以免与复选框的多选语义混淆。</td>
                                </tr>
                                <tr>
                                    <td class="font-bold text-white btn-custom-font" data-i18n-zh="标签与说明" data-i18n-en="Label & Description">标签与说明</td>
                                    <td class="btn-custom-font" data-i18n-zh="标签字号：20-24；说明字号：18-20" data-i18n-en="Label font size: 20–24; Description font size: 18–20">标签字号：20-24；说明字号：18-20</td>
                                    <td class="btn-custom-font" data-i18n-zh="TFT 建议标签字号不小于 16 dp，远场场景按真实屏幕验证可读性。" data-i18n-en="Recommended minimum label font size on TFT displays is 16 dp; verify legibility on actual screens for far-field scenarios.">TFT 建议标签字号不小于 16 dp，远场场景按真实屏幕验证可读性。</td>
                                </tr>
                                <tr>
                                    <td class="font-bold text-white btn-custom-font" data-i18n-zh="热区" data-i18n-en="Touch Target">热区</td>
                                    <td class="btn-custom-font" data-i18n-zh="最小热区：44 × 44 dp" data-i18n-en="Minimum touch target: 44 × 44 dp">最小热区：44 × 44 dp</td>
                                    <td class="btn-custom-font" data-i18n-zh="家电触控建议热区高度为 48-56 dp。" data-i18n-en="Recommended touch target height for home appliance touchscreens is 48–56 dp.">家电触控建议热区高度为 48-56 dp。</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <hr class="border-t border-gray-800">

            <!-- ================= 05 交互与反馈规则 ================= -->
            <section id="module-interaction-feedback" class="space-y-10">
                <div class="flex items-baseline gap-4">
                    <span class="module-num text-3xl text-[#E9BD85]">05</span>
                    <div>
                        <h2 class="text-2xl md:text-3xl font-bold text-white btn-custom-font" data-i18n-zh="交互与反馈规则" data-i18n-en="Interaction & Feedback Rules">交互与反馈规则</h2>
                        <p class="text-sm text-gray-300 mt-1.5 leading-relaxed btn-custom-font" data-i18n-zh="明确选择结果的生效时机，并让界面状态与设备真实状态保持一致。" data-i18n-en="Clarify when selection results take effect and keep UI states synchronized with actual device states.">明确选择结果的生效时机，并让界面状态与设备真实状态保持一致。</p>
                    </div>
                </div>

                <div class="gallery-panel p-0 overflow-hidden rounded-none border border-white/5 bg-black/30">
                    <div class="table-wrap">
                        <table class="spec-table">
                            <thead>
                                <tr>
                                    <th class="btn-custom-font" data-i18n-zh="维度" data-i18n-en="Dimension">维度</th>
                                    <th class="btn-custom-font" data-i18n-zh="规则说明" data-i18n-en="Rule Description">规则说明</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="font-bold text-white btn-custom-font" data-i18n-zh="选择切换" data-i18n-en="Selection Switching">选择切换</td>
                                    <td class="btn-custom-font" data-i18n-zh="选择新选项时立即取消同组旧选项；再次点击当前项保持选中，不提供取消选中的空状态。" data-i18n-en="Selecting a new option immediately deselects the previous option in the same group; clicking the currently active option keeps it selected, with no empty unselected state.">选择新选项时立即取消同组旧选项；再次点击当前项保持选中，不提供取消选中的空状态。</td>
                                </tr>
                                <tr>
                                    <td class="font-bold text-white btn-custom-font" data-i18n-zh="生效方式" data-i18n-en="Application Timing">生效方式</td>
                                    <td class="btn-custom-font" data-i18n-zh="低风险设置可选择后立即生效；启动程序或高风险操作必须通过独立按钮确认。页面需明确说明采用哪种方式。" data-i18n-en="Low-risk settings may take effect immediately upon selection; starting a program or high-risk actions must require confirmation via a separate button. Clearly indicate which mode applies on the page.">低风险设置可选择后立即生效；启动程序或高风险操作必须通过独立按钮确认。页面需明确说明采用哪种方式。</td>
                                </tr>
                                <tr>
                                    <td class="font-bold text-white btn-custom-font" data-i18n-zh="同步反馈" data-i18n-en="Sync Feedback">同步反馈</td>
                                    <td class="btn-custom-font" data-i18n-zh="选择后立即更新界面；设备响应超过 300 ms 时显示“正在应用”并阻止重复操作。成功后确认结果，失败则恢复原值并说明原因。" data-i18n-en="Update the UI immediately upon selection; if device response exceeds 300 ms, display 'Applying...' and block duplicate actions. Confirm the result on success, or revert to the previous value and explain the cause on failure.">选择后立即更新界面；设备响应超过 300 ms 时显示“正在应用”并阻止重复操作。成功后确认结果，失败则恢复原值并说明原因。</td>
                                </tr>
                                <tr>
                                    <td class="font-bold text-white btn-custom-font" data-i18n-zh="不可用状态" data-i18n-en="Unavailable State">不可用状态</td>
                                    <td class="btn-custom-font" data-i18n-zh="离线、童锁或运行限制导致选项不可用时，保留其位置并说明原因。当前选择失效时要求用户重新选择，不自动替换。" data-i18n-en="When an option is unavailable due to offline status, child lock, or operational limits, preserve its position and state the reason. If the current selection becomes invalid, prompt the user to reselect rather than auto-replacing it.">离线、童锁或运行限制导致选项不可用时，保留其位置并说明原因。当前选择失效时要求用户重新选择，不自动替换。</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <hr class="border-t border-gray-800">

            <!-- ================= 07 使用与验收 ================= -->
            <section id="module-best-practices" class="space-y-10">
                <div class="flex items-baseline gap-4">
                    <span class="module-num text-3xl text-[#E9BD85]">07</span>
                    <div>
                        <h2 class="text-2xl md:text-3xl font-bold text-white btn-custom-font" data-i18n-zh="使用与验收" data-i18n-en="Best Practices & QA">使用与验收</h2>
                        <p class="text-sm text-gray-300 mt-1.5 leading-relaxed btn-custom-font" data-i18n-zh="规范设计师与开发团队在搭建 UI 与验收交付时的红线准则。" data-i18n-en="Core guardrails for designers and engineering teams during UI implementation and QA handoff.">规范设计师与开发团队在搭建 UI 与验收交付时的红线准则。</p>
                    </div>
                </div>

                <div class="gallery-panel p-8 md:p-12 space-y-8 rounded-none border border-white/5 bg-black/30">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div class="space-y-4">
                            <h3 class="text-base font-bold text-emerald-400 tracking-wider btn-custom-font" data-i18n-zh="✓ 推荐" data-i18n-en="✓ Do">✓ 推荐</h3>
                            <ul class="space-y-3 text-sm text-gray-200 leading-relaxed">
                                <li class="flex items-start gap-2"><span class="text-emerald-400 font-bold">•</span> <span class="btn-custom-font" data-i18n-zh="同组只放同一维度且彼此互斥的选项" data-i18n-en="Include only mutually exclusive options of the same dimension within a group">同组只放同一维度且彼此互斥的选项</span></li>
                                <li class="flex items-start gap-2"><span class="text-emerald-400 font-bold">•</span> <span class="btn-custom-font" data-i18n-zh="保留当前选中项，并直接说明禁用原因" data-i18n-en="Preserve the current selection and clearly explain why disabled options are unavailable">保留当前选中项，并直接说明禁用原因</span></li>
                                <li class="flex items-start gap-2"><span class="text-emerald-400 font-bold">•</span> <span class="btn-custom-font" data-i18n-zh="使用独立按钮启动程序或设置" data-i18n-en="Use a separate button to start a program or apply settings">使用独立按钮启动程序或设置</span></li>
                            </ul>
                        </div>
                        <div class="space-y-4">
                            <h3 class="text-base font-bold text-rose-400 tracking-wider btn-custom-font" data-i18n-zh="✕ 避免" data-i18n-en="✕ Don't">✕ 避免</h3>
                            <ul class="space-y-3 text-sm text-gray-200 leading-relaxed">
                                <li class="flex items-start gap-2"><span class="text-rose-400 font-bold">•</span> <span class="btn-custom-font" data-i18n-zh="将程序、温度和附加功能混在同一组" data-i18n-en="Mix programs, temperatures, and add-on features in the same group">将程序、温度和附加功能混在同一组</span></li>
                                <li class="flex items-start gap-2"><span class="text-rose-400 font-bold">•</span> <span class="btn-custom-font" data-i18n-zh="点击选项后立即启动高风险设备任务" data-i18n-en="Start high-risk appliance tasks immediately upon clicking an option">点击选项后立即启动高风险设备任务</span></li>
                                <li class="flex items-start gap-2"><span class="text-rose-400 font-bold">•</span> <span class="btn-custom-font" data-i18n-zh="使用半选态或无提示地替换用户选择" data-i18n-en="Use an indeterminate state or replace user selections without notice">使用半选态或无提示地替换用户选择</span></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    `;

    // 绑定基础单选点击交互逻辑
    const basicRadioGroup = document.getElementById('interactive-basic-radio');
    if (basicRadioGroup) {
        const labels = basicRadioGroup.querySelectorAll('label');
        labels.forEach(label => {
            label.addEventListener('click', () => {
                labels.forEach(l => {
                    l.classList.remove('is-selected');
                    const radio = l.querySelector('input[type="radio"]');
                    if (radio) radio.checked = false;
                });
                label.classList.add('is-selected');
                const radio = label.querySelector('input[type="radio"]');
                if (radio) radio.checked = true;
            });
        });
    }

    // 绑定按钮式单选点击交互逻辑
    const buttonRadioGroup = document.getElementById('interactive-button-radio');
    if (buttonRadioGroup) {
        const buttons = buttonRadioGroup.querySelectorAll('button');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => {
                    b.classList.remove('is-checked');
                    const dot = b.querySelector('.cs-radio-dot');
                    if (dot) dot.classList.add('is-hidden');
                });
                btn.classList.add('is-checked');
                const dot = btn.querySelector('.cs-radio-dot');
                if (dot) dot.classList.remove('is-hidden');
            });
        });
    }

    // 语言切换与同步应用函数
    const applyLang = () => {
        const lang = localStorage.getItem('haier-guideline-language') || 'zh';
        document.querySelectorAll('[data-i18n-zh][data-i18n-en]').forEach((el) => {
            const targetText = el.dataset[lang === 'zh' ? 'i18nZh' : 'i18nEn'];
            if (targetText) {
                el.textContent = targetText;
            }
        });
    };

    applyLang();

    window.addEventListener('storage', applyLang);
    window.addEventListener('languageChanged', applyLang);

    document.addEventListener('click', (e) => {
        const toggleBtn = e.target.closest('#language-switcher, [data-lang-toggle]');
        if (toggleBtn) {
            setTimeout(applyLang, 50);
        }
    });
});


