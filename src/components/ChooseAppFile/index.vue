<template>
  <view class="main">
    <view @click="renderJS.createFileInputDom">
      <slot />
    </view>
  </view>
</template>
<script>
export default {
  name: "ChooseAppFile",
  emits: ["fileChange"],
  data() {
    return {
      fileName: "",
      filePath: "",
    };
  },
  methods: {
    async receiveRenderFile(result) {
      // #ifdef APP-PLUS
      const fileUrl = await this.base64toPath(result.filePath, result.name);
      this.filePath = fileUrl.localAbsolutePath;
      // #endif
      // #ifdef H5
      this.filePath = result.filePath;
      // #endif
      this.$emit("fileChange", {
        fileName: result.name,
        filePath: this.filePath,
      });
    },

    //将base64转成路径
    async base64toPath(base64, attachName) {
      let _that = this;
      return new Promise(function (resolve, reject) {
        const filePath = `_doc/chooseAppFile/${attachName}`;
        plus.io.resolveLocalFileSystemURL(
          "_doc",
          function (entry) {
            entry.getDirectory(
              "chooseAppFile",
              {
                create: true,
                exclusive: false,
              },
              function (entry) {
                entry.getFile(
                  attachName,
                  {
                    create: true,
                    exclusive: false,
                  },
                  function (entry) {
                    entry.createWriter(function (writer) {
                      writer.onwrite = function (res) {
                        const obj = {
                          relativePath: filePath,
                          localAbsolutePath: plus.io.convertLocalFileSystemURL(filePath),
                        };
                        resolve(obj);
                      };
                      writer.onerror = reject;
                      writer.seek(0);
                      writer.writeAsBinary(_that.getSymbolAfterString(base64, ","));
                    }, reject);
                  },
                  reject,
                );
              },
              reject,
            );
          },
          reject,
        );
      });
    },
    // 取某个符号后面的字符
    getSymbolAfterString(val, symbolStr) {
      if (val == undefined || val == null || val == "") {
        return "";
      }
      val = val.toString();
      const index = val.indexOf(symbolStr);
      if (index != -1) {
        val = val.substring(index + 1, val.length);
        return val;
      } else {
        return val;
      }
    },
  },
};
</script>
<!--<script>-->
<script module="renderJS" lang="renderjs">
export default {
  data() {
    return {};
  },
  mounted() {},
  methods: {
    createFileInputDom(e, ownerVm) {
      let fileInput = document.createElement("input");
      fileInput.setAttribute("type", "file");
      fileInput.setAttribute("accept", "*");
      fileInput.click();
      fileInput.addEventListener("change", (e) => {
        let file = e.target.files[0];
        // #ifdef APP-PLUS
        let reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = function (event) {
          const base64Str = event.target.result; // 文件的base64
          // ownerVm.callMethod("parseJSONData", base64Str);

          // 如果需要得到文件的本地路径，可以通过下面方法
          ownerVm.callMethod("receiveRenderFile", {
            name: file.name,
            filePath: base64Str,
          });
        };
        // #endif

        // #ifdef H5
        // 如果需要得到文件的本地路径，可以通过下面方法
        const filePath = URL.createObjectURL(file);
        ownerVm.callMethod("receiveRenderFile", {
          name: file.name,
          filePath: filePath,
        });
        // #endif
      });
    },
  },
};
</script>
