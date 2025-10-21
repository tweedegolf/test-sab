import dotenv from "dotenv"
import { Storage, StorageAdapterConfig } from "@tweedegolf/storage-abstraction";
import { Provider, AdapterConfigAmazonS3 } from "@tweedegolf/sab-adapter-amazon-s3";

function run() {
    dotenv.config();

    const configDevelop: AdapterConfigAmazonS3 = {
        provider: Provider.MINIO_S3,
        bucketName: process.env.BUCKET_NAME,
        region: "us-east-1",
        endpoint: process.env.MINIO_ENDPOINT_S3,
        accessKeyId: process.env.MINIO_ACCESS_KEY,
        secretAccessKey: process.env.MINIO_SECRET_KEY,
    }

    const configProduction: AdapterConfigAmazonS3 = {
        provider: Provider.AWS,
        bucketName: process.env.BUCKET_NAME,
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        region: process.env.AWS_REGION,
    };

    let config: null | AdapterConfigAmazonS3 = null;
    let environment = process.env.ENVIRONMENT;

    if (environment === "develop") {
        config = configDevelop
    } else if (environment === "production") {
        config = configProduction
    }

    if (config === null) {
        console.log("environment should be either 'develop' or 'production")
        process.exit(1)
    }

    const s = new Storage(config as StorageAdapterConfig);
    console.log(environment);
    console.log(s.getConfig());
}

run();
