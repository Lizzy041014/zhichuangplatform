<template>
  <div class="file-preview">
    <!-- 渲染层 -->
    <div class="preview-container" v-if="currentFile">
      <div v-if="isImage(currentFile.type)" class="image-preview">
        <img :src="currentFile.url" alt="Preview" ref="imgRef" @mousedown="startDrag" />
      </div>
      <div v-else-if="isPdf(currentFile.type)" class="pdf-preview">
        <embed :src="currentFile.url + '#toolbar=0'" type="application/pdf"  width="1200px" height="500px" />
      </div>
      <div v-else-if="isVideo(currentFile.type)" class="video-preview">
        <video controls width="1200" height="700" :src="currentFile.url"></video>
      </div>
      <div v-else-if="isDoc(currentFile.type)" class="doc-preview">
        <iframe :src="getDocViewerUrl(currentFile.url)" frameborder="0" width="1200px" height="890px"></iframe>
      </div>
      <div v-else class="unsupported-preview">
        <p>Unsupported file type</p>
      </div>
    </div>

    <!-- 关闭按钮 -->
    <button class="close-btn" @click="closePreview">
      <i class="el-icon-close">X</i>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { ElIcon } from 'element-plus';
import { ArrowLeft, ArrowRight, Download, Close } from '@element-plus/icons-vue';

const props = defineProps({
  files: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(['close']);

// 当前显示的文件索引
const currentIndex = ref(0);

// 计算当前文件
const currentFile = computed(() => props.files[currentIndex.value]);

// 文件类型检查函数
const isImage = (type) => ['jpg', 'jpeg', 'png', 'gif'].includes(type.toLowerCase());
const isPdf = (type) => ['pdf'].includes(type.toLowerCase());
const isVideo = (type) => ['mp4', 'webm', 'mov'].includes(type.toLowerCase());
const isDoc = (type) => ['doc', 'docx', 'ppt', 'pptx'].includes(type.toLowerCase());

// 获取文档查看器URL
const getDocViewerUrl = (url) => {
  return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`;
};

// 放大图片
const zoomIn = () => {
  if (isImage(currentFile.value.type)) {
    const img = document.querySelector('.image-preview img');
    img.style.transform = `scale(${parseFloat(img.style.transform.split('(')[1] || 1) * 1.1})`;
  }
};

// 缩小图片
const zoomOut = () => {
  if (isImage(currentFile.value.type)) {
    const img = document.querySelector('.image-preview img');
    img.style.transform = `scale(${parseFloat(img.style.transform.split('(')[1] || 1) / 1.1})`;
  }
};

// 重置缩放
const resetZoom = () => {
  if (isImage(currentFile.value.type)) {
    const img = document.querySelector('.image-preview img');
    img.style.transform = 'scale(1)';
  }
};

// 开始拖拽图片
const startDrag = (e) => {
  if (isImage(currentFile.value.type)) {
    let startX = e.clientX;
    let startY = e.clientY;
    let img = e.target;

    const drag = (moveEvent) => {
      img.style.left = `${img.offsetLeft + moveEvent.clientX - startX}px`;
      img.style.top = `${img.offsetTop + moveEvent.clientY - startY}px`;
      startX = moveEvent.clientX;
      startY = moveEvent.clientY;
    };

    const stopDrag = () => {
      document.removeEventListener('mousemove', drag);
      document.removeEventListener('mouseup', stopDrag);
    };

    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', stopDrag);
  }
};

// 下载文件
const downloadFile = () => {
  window.location.href = currentFile.value.downloadUrl;
};

// 切换到下一个文件
const nextFile = () => {
  if (currentIndex.value < props.files.length - 1) {
    currentIndex.value++;
  }
};

// 切换到上一个文件
const prevFile = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--;
  }
};

// 关闭预览
const closePreview = () => {
  emit('close');
};
</script>

<style scoped>
.file-preview {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
}

.preview-container {
  max-width: 100%;
  max-height: 100%;
  overflow: hidden;
  margin:0 auto;
}

.image-preview img {
  max-width: 100%;
  max-height: 100%;
  cursor: grab;
  transition: transform 0.2s ease;
}

.controls {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}

.navigation {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}

.close-btn {
  position: absolute;
  top: 10px;
  right: 30px;
  font-size: 20px;
  /*font-family: "楷体";*/
  padding: 10px 15px;
  background-color:#686f9a;
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: 0.3s ease-in-out;
}
.close-btn:hover{
  background-color: #84b289;
  color:#FFFFFF;
}
</style>-->