<script setup lang="ts">
import LegalPage from "../components/LegalPage.vue";
</script>

<!-- Generic text: review it (and add a contact address) before launch. -->
<template>
  <LegalPage title="Privacy policy" updated="November 24, 2026">
    <p>
      REXO is built so that your resume stays yours. There are no accounts and we don't run a server
      that stores what you type.
    </p>

    <h2>What we store</h2>
    <p>
      Everything you enter in the editor is saved in your browser's local storage on your own
      device, so you can come back to it later. It is not sent to us or to anyone else.
    </p>

    <h2>PDFs and backups</h2>
    <p>
      PDF and JSON files are created in your browser and downloaded straight to your device. We
      never receive a copy.
    </p>

    <h2>Third-party services</h2>
    <ul>
      <li>
        Fonts are loaded from Google Fonts, which receives standard request data such as your IP
        address.
      </li>
    </ul>

    <h2>Deleting your data</h2>
    <p>
      Use <strong>Start over</strong> in the editor's menu, or clear this site's data in your
      browser settings. Either removes your resume from your device.
    </p>
  </LegalPage>
</template>
