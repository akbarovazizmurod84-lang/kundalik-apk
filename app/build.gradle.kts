plugins {
    id("com.android.application")
}

android {
    namespace = "uz.loyiha.kundalik"
    compileSdk = 34

    defaultConfig {
        applicationId = "uz.loyiha.kundalik"
        minSdk = 24
        targetSdk = 34
        // Har bir GitHub yig'ishida versiya raqami o'zi oshadi,
        // shunda yangi APK eskisining ustidan yangilanib o'rnatiladi.
        val run = (System.getenv("GITHUB_RUN_NUMBER") ?: "0").toInt()
        versionCode = run + 1
        versionName = "1.0.$run"
    }

    // Doimiy kalit: barcha versiyalar bir xil imzolanadi,
    // shuning uchun yangilanganda ma'lumotlar saqlanib qoladi.
    // Kalit repozitoriyda emas: GitHub Actions uni KUNDALIK_KEY secret'idan tiklaydi.
    val kalit = file("kundalik.keystore")
    signingConfigs {
        create("kundalik") {
            storeFile = kalit
            storePassword = System.getenv("KUNDALIK_PASS") ?: "kundalik2026"
            keyAlias = "kundalik"
            keyPassword = System.getenv("KUNDALIK_PASS") ?: "kundalik2026"
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = if (kalit.exists()) signingConfigs.getByName("kundalik")
                            else signingConfigs.getByName("debug")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
