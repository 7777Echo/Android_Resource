Android开机流程
按下电源键---->soc(芯片)复位--->初始化最小硬件(cpu/时钟/内部ram/存储控制器)，查找并加载bootloader到内存
--->初始化外设并且校验内核和分区的完整性(avb)处理启动模式
--->linux内核启动先内核自解压再内核初始化(内存管理/进程调度/中断/设备驱动)再到文件系统挂载最终init进程创建
--->挂载分区，启动各种native服务启动zygote进程
--->所有APP和SystemServer 都是它fork出来的，预加载 framework 资源、系统类、共享库（减少应用启动开销）
--->启动所有系统服务：AMS、PMS、WMS、PMS、PowerManagerService
--->AMS 通知 WMS/SurfaceFlinger 显示 bootanimation。启动 SystemUI
--->Launcher 启动（进入桌面）,系统发送全局广播 ACTION_BOOT_COMPLETED，标志开机完成。

ams=ActivityMangerService Android系统的核心服务，负责四大组件的启动,调度，生命周期管理，进程管理，内存管理.所有的app的组件和进程都是由ams管理
AMS主要功能
管理四大组件(Activity Service BroadcastReciver ContentProvider )
调度activity的生命周期
管理应用进程(创建 销毁 优先级)
管理任务栈内存管理
内存管理 杀死低内存
权限管理 内存管理

activity的启动流程
1.应用进程发起请求：通过Activity的startActivity()方法发起请求，自身不处理，委托给Instrumentation；Instrumentation封装参数、校验权限后，通过Binder跨进程调用SystemServer进程的ATMS（ActivityTaskManagerService）。
2.ATMS调度处理：ATMS接收请求后，由ActivityStarter解析Intent、匹配目标Activity、处理启动模式与任务栈；同时判断目标进程是否存在，若不存在，触发进程创建。
3.Zygote孵化应用进程：ATMS通过Socket通知Zygote，Zygote以“写时复制”机制fork新进程；新进程执行ActivityThread.main()，初始化主线程Looper、绑定ATMS，启动消息循环。
4.Application与Activity初始化：进程初始化后，ATMS回调创建Application（执行attachBaseContext()、onCreate()）；随后通过ApplicationThread发送消息，反射创建Activity实例，调用attach()绑定窗口、上下文，回调onCreate()。
5.生命周期与界面渲染：Activity依次回调onCreate()→onStart()→onResume()；onResume()后，ViewRootImpl触发View三大绘制流程（measure、layout、draw），SurfaceFlinger合成图层并显示到屏幕，启动完成




wms=WindowMangerservice，Android系统窗口管理核心服务，运行在system_server里面,是界面交互和显示的总指挥
管理所有的窗口的生命周期，层级，布局，焦点，输入事件，并且和SurfaceFlinger协作完成最终显示

WMS AMS SurfaceFliger input的关系
ams是保证"activity可不可以活"
wms是保证"窗口的位置大小层级 谁能点击输入事件"
SurfaceFlinger管真正画在屏幕上
input管理"你点了谁"

WMS AMS SurfaceFliger input之间的流程
ams决定要不要启动这个页面 负责进程的是否创建 activity的生命周期，任务栈，告诉wms，我要启动MainActivty,wms给我准备窗口
wms接收到ams命令后创建window 分配surface,定位置 大小，层级，焦点，动画，遮挡等 并且告诉SurfaceFlinger帮忙合并渲染出去
SurfaceFlinger是真正的硬件合并，渲染 显示的人
inputMangerService管理触摸，按键事件，点击屏幕的时候 input拿到坐标 询问wms是那个窗口 wms查层级焦点区域 再把事件丢给对应的app/view


pms=PackMangerService,负责所有apk的全生命周期
1. APK 安装、卸载与更新
2.解析每个apk的清单文件
3.权限管理



V1：签文件，兼容好，不安全，慢
V2：签整个 APK，快、安全，7.0+(先对齐再签名)
V3：V2 基础 + 密钥轮替，9.0+


PMS 启动流程（系统开机）
SystemServer 启动，加载 PMS 作为核心服务
读取 /data/system/packages.xml 恢复历史应用记录
扫描所有 APK 目录：
系统应用（/system）→ 厂商应用 → 用户应用（/data）
逐个解析 AndroidManifest、验证签名、分配 UID
初始化权限、组件注册表
发送 ACTION_PACKAGES_SCAN_FINISHED 广播
apk的安装
验证签名、包名冲突、版本兼容性
拷贝 APK 至 /data/app/（第三方）或 /system/app/（系统）
分配唯一 UID (User ID)，建立沙箱数据目录 /data/data/<包名>
执行 dex2oat 编译优化（生成 .odex/.vdex）
写入信息至 /data/system/packages.xml



SystemUI 是系统核心系统服务进程，负责所有系统级界面与交互

SystemUI 是在 SystemServer 的 startOtherServices 阶段，等 AMS、WMS 等核心服务全部初始化完成后，在 AMS.systemReady () 的回调里，由 SystemServer 调用 startSystemUi () 主动启动 SystemUIService，然后在 SystemUIService 的 onCreate 中加载所有组件（状态栏、导航栏、锁屏等），最后通过 BOOT_COMPLETED 广播做收尾初始化




状态栏 导航栏 通知 快捷开关 音量弹窗 锁屏界面 最近任务 全局手势 Taost 系统弹窗
1.窗口机制
SystemUI 不是普通 Activity，是直接通过 WindowManager 添加 View



























