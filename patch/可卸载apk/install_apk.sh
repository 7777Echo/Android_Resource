#!/system/bin/sh

export PATH="/system/bin"

install_c_app() {
  YOUTUBE_APK_NAME="coding.yu.cppcompiler.new" #包名
  YOUTUBE_APK_PATH="/odm/app/c.apk"  #apk路径

  # 检查 YouTube 是否已安装
  if "${PATH}/pm" list packages | grep -q "${YOUTUBE_APK_NAME}"; then
    echo "C++ is already installed!"
  else
    echo "C++ is not installed!"
    # 安装 YouTube
    if "${PATH}/pm" install -r "${YOUTUBE_APK_PATH}" >/dev/null; then
      echo "C++ installation success!"
    else
      echo "Failed to install YouTube!"
    fi
  fi
}

  # 调用安装 c ++ 应用的函数
  install_c_app


exit 0




