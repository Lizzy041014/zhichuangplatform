<template>
  <div class="viewItemFile">
    <!-- 预览文件 -->
    <el-dialog
        width="61%"
        class="viewItemFileDialog"
        title="预 览"
        v-model="dialogVisible"
        :before-close="handleClose"
        :close-on-click-modal="false"
        :close-on-press-escape="false"
    >
      <div class="preview-content" v-if="isImage">
        <img style="display: block; max-width: 100%; margin: 0 auto" :src="imgUrl" alt="" />
      </div>
      <div class="preview-content" v-if="isDocx">
        <div ref="file"></div>
      </div>
      <div class="preview-content" v-if="isExcel">
        <el-radio-group size="small" v-model="excel.sheetNameActive" @change="getSheetNameTable">
          <el-radio-button v-for="(item, index) in excel.sheetNames" :key="index" :label="item"></el-radio-button>
        </el-radio-group>
        <div style="margin-top: 5px;border: 1px solid #a0a0a0;overflow:auto;">
          <div v-html="excel.SheetActiveTable" style="padding: 10px 15px"></div>
        </div>
      </div>
      <div class="preview-content" v-if="isPdf">
        <iframe :src="pdfurl" type="application/x-google-chrome-pdf" width="100%" height="1000px"></iframe>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue';
import * as docx from 'docx-preview';
import XLSX from 'xlsx';
import axios from 'axios';

const props = defineProps({
  url: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true
  }
});

const dialogVisible = ref(false);
const imgUrl = ref('');
const pdfurl = ref('');
const loading = ref(false);
const excel = reactive({
  workbook: {},
  sheetNames: [],
  sheetNameActive: "",
  SheetActiveTable: ""
});

// 文件类型判断
const isImage = () => ['JPG', 'JPEG', 'PNG', 'jpg', 'jpeg', 'png'].includes(props.type);
const isDocx = () => props.type === 'docx';
const isExcel = () => props.type === 'xlsx';
const isPdf = () => props.type === 'pdf';

onMounted(() => {
  init();
});

function init() {
  if (isImage()) {
    loadImage();
  } else if (isPdf()) {
    loadPdf();
  } else if (isExcel()) {
    loadExcel();
  } else if (isDocx()) {
    loadDocx();
  }

  dialogVisible.value = true;
}

function loadImage() {
  axios.get(props.url, { responseType: 'blob' })
      .then(res => {
        const imageUrl = URL.createObjectURL(res.data);
        imgUrl.value = imageUrl;
      });
}

function loadPdf() {
  axios.get(props.url, { responseType: 'blob' })
      .then(res => {
        const url = URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
        pdfurl.value = url;
      });
}

function loadExcel() {
  axios.get(props.url, { responseType: 'arraybuffer' })
      .then(res => {
        const workbook = XLSX.read(new Uint8Array(res.data), { type: 'array' });
        excel.workbook = workbook;
        excel.sheetNames = workbook.SheetNames;
        excel.sheetNameActive = workbook.SheetNames[0];
        getSheetNameTable(workbook.SheetNames[0]);
      });
}

function loadDocx() {
  axios.get(props.url, { responseType: 'blob' })
      .then(res => {
        docx.renderAsync(res.data, $refs.file);
      });
}

function getSheetNameTable(sheetName) {
  try {
    const worksheet = excel.workbook.Sheets[sheetName];
    let htmlData = XLSX.utils.sheet_to_html(worksheet, { header: '', footer: '' });
    htmlData = htmlData.replace(/<table/, '<table class="default-table" border="1px solid #ccc" cellpadding="0" cellspacing="0"');
    htmlData = htmlData.replace(/<tr/, '<tr style="background:#b4c9e8"');
    excel.SheetActiveTable = htmlData;
  } catch (e) {
    excel.SheetActiveTable = '<h4 style="text-align: center">暂无内容</h4>';
  }
}

function handleClose() {
  dialogVisible.value = false;
}
</script>


<style lang="scss" scoped>
.viewItemFile {
  .preview-content {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      max-height: 600px;
      max-width: 600px;
    }

    iframe {
      width: 100%;
      height: 1000px;
    }
  }

  ::v-deep .el-dialog {
    margin: 0 !important;
    height: 100vh !important;

    .el-dialog__footer {
      margin-bottom: 30px;
      padding: 0px;
    }

    .el-dialog__body {
      height: 96%;
      width: 100%;
      padding: 0;
      overflow: auto;
    }
  }

  ::v-deep table {
    width: 100% !important;
    border-collapse: collapse !important;
    border-spacing: 0 !important;
    text-align: center !important;
    border: 0px !important;
    overflow-x: auto !important;

    tr td {
      border-right: 1px solid gray !important;
      border-bottom: 1px solid gray !important;
      width: 300px !important;
      height: 33px !important;
    }
  }
}
</style>