关闭adb服务/*2023/8/13*/
adb kill-server

开启adb服务
adb start-server

查看当前连接的手机设备
adb devices

重启设备
adb reboot

查看日志 
adb logcat 

清除日志 
adb logcat -c

安装应用
adb install <name.apk>

卸载安装包
adb uninstall <name.apk>

断开连接
adb disconnect <设备名>　　

文件复制到移动设备 ，后面跟设备目录
adb push filename /sdcard/

启动Intent
adb shell am start -a action
adb shell am start -d date
adb shell am start -n packageName/.className

强制关闭一个应用程序
adb shell am force-stop <packageName>

清除指定apk包的数据
adb shell pm clear <packageName>

列举出所有包含<intent>的package
adb shell pm list packages

打开系统设置页
adb shell am start -n com.android.settings/.Settings

强制关闭蓝牙通话 app
adb shell am force-stop com.semisky.bluetooth

打开蓝牙通话首页并打印耗时

打印package信息
adb shell dumpsys package <packageName>

打印文件 MD5
certutil -hashfile <文件绝对路径> md5

查看当前 top activity
adb shell "dumpsys activity top | grep ACTIVITY | tail -n 1"

查看当前应用安装目录
adb shell pm path <packageName>

安装Bluetooth.apk 的debug包至系统目录下
adb push D:\Projects\MC11_APPS\igentai\appSrc\AutoBluetooth\app\build\outputs\apk\debug\AutoBluetooth.apk /system/priv-app/AutoBluetooth/

打开触摸反馈 和 指针
adb shell settings put system show_touches 1
adb shell settings put system pointer_location 1

跳转到launcher3页面

adb shell am start com.android.launcher3/com.android.launcher3.uioverrides.QuickstepLauncher
