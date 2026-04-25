Android开机流程
按下电源键---->soc(芯片)复位--->初始化最小硬件(cpu/时钟/内部ram/存储控制器)，查找并加载bootloader到内存
--->初始化外设并且校验内核和分区的完整性(avb)处理启动模式
--->linux内核启动先内核自解压再内核初始化(内存管理/进程调度/中断/设备驱动)再到文件系统挂载最终init进程创建
--->挂载分区，启动各种native服务启动zygote进程
--->所有APP和SystemServer 都是它fork出来的，预加载 framework 资源、系统类、共享库（减少应用启动开销）
--->启动所有系统服务：AMS、PMS、WMS、PMS、PowerManagerService
--->AMS 通知 WMS/SurfaceFlinger 显示 bootanimation。启动 SystemUI
--->Launcher 启动（进入桌面）,系统发送全局广播 ACTION_BOOT_COMPLETED，标志开机完成。





















