FROM --platform=$BUILDPLATFORM node:24.22.3 AS FRONT
WORKDIR /web

# Copy only dependency files first for better caching
COPY ./web/package.json ./web/yarn.lock ./
RUN yarn install --frozen-lockfile --network-timeout 1000000

# Copy source files and build
COPY ./web .
RUN NODE_OPTIONS="--max-old-space-size=4096" yarn run build

FROM --platform=$BUILDPLATFORM alpine:latest AS STATIC
# Static assets (img/, flag-icons/, casdoor/models, site/casdoor) from
# https://github.com/casdoor/static, served by Casdoor itself from web/build
# so the image needs no CDN (cdn.casbin.org) at runtime.
RUN apk add --no-cache git \
    && git clone --depth 1 https://github.com/casdoor/static.git /static \
    && rm -rf /static/.git

FROM --platform=$BUILDPLATFORM golang:1.26.10 AS BACK
WORKDIR /go/src/casdoor
# The release tag, read by build.sh; without it build.sh takes the nearest tag
ARG VERSION

# Copy only go.mod and go.sum first for dependency caching
COPY go.mod go.sum ./
RUN go mod download

# Copy source files
COPY . .

RUN ./build.sh

FROM alpine:latest AS STANDARD
LABEL MAINTAINER="https://casdoor.org/"
ARG USER=casdoor
ARG TARGETOS
ARG TARGETARCH
ENV BUILDX_ARCH="${TARGETOS:-linux}_${TARGETARCH:-amd64}"

RUN sed -i 's/https/http/' /etc/apk/repositories
RUN apk add --update sudo
RUN apk add tzdata
RUN apk add curl
RUN apk add ca-certificates && update-ca-certificates

RUN adduser -D $USER -u 1000 \
    && echo "$USER ALL=(ALL) NOPASSWD: ALL" > /etc/sudoers.d/$USER \
    && chmod 0440 /etc/sudoers.d/$USER \
    && mkdir logs \
    && chown -R $USER:$USER logs

USER 1000
WORKDIR /
COPY --from=BACK --chown=$USER:$USER /go/src/casdoor/server_${BUILDX_ARCH} ./server
COPY --from=BACK --chown=$USER:$USER /go/src/casdoor/swagger ./swagger
COPY --from=BACK --chown=$USER:$USER /go/src/casdoor/conf/app.conf ./conf/app.conf
COPY --from=FRONT --chown=$USER:$USER /web/build ./web/build
COPY --from=STATIC --chown=$USER:$USER /static/img ./web/build/img
# WSSO branding: override the default Casdoor logo with our own
COPY --chown=$USER:$USER ./web/branding/wsso-logo_1185x256.png ./web/build/img/wsso-logo_1185x256.png
COPY --chown=$USER:$USER ./web/branding/wsso-logo_1185x256_dark.png ./web/build/img/wsso-logo_1185x256_dark.png
COPY --chown=$USER:$USER ./web/branding/wsso-favicon.png ./web/build/img/wsso-favicon.png
COPY --chown=$USER:$USER ./web/branding/wsso-favicon.png ./web/build/img/favicon.png
COPY --chown=$USER:$USER ./web/branding/wsso-favicon.ico ./web/build/img/casbin/favicon.ico
COPY --from=STATIC --chown=$USER:$USER /static/flag-icons ./web/build/flag-icons
COPY --from=STATIC --chown=$USER:$USER /static/casdoor ./web/build/casdoor
COPY --from=STATIC --chown=$USER:$USER /static/site/casdoor ./web/build/site/casdoor
ENV staticBaseUrl=""
COPY --from=BACK --chown=$USER:$USER /go/src/casdoor/LICENSE ./LICENSE
COPY --from=BACK --chown=$USER:$USER /go/src/casdoor/ee/LICENSE ./ee/LICENSE

HEALTHCHECK --interval=10s --timeout=5s --start-period=60s --retries=3 \
    CMD curl -fsS "http://127.0.0.1:${httpport:-8000}/api/health" > /dev/null || exit 1

ENTRYPOINT ["/server"]


FROM debian:latest AS ALLINONE
LABEL MAINTAINER="https://casdoor.org/"
ARG TARGETOS
ARG TARGETARCH
ENV BUILDX_ARCH="${TARGETOS:-linux}_${TARGETARCH:-amd64}"

RUN apt update
RUN apt install -y ca-certificates lsof curl && update-ca-certificates

WORKDIR /
COPY --from=BACK /go/src/casdoor/server_${BUILDX_ARCH} ./server
COPY --from=BACK /go/src/casdoor/swagger ./swagger
COPY --from=BACK /go/src/casdoor/docker-entrypoint.sh /docker-entrypoint.sh
COPY --from=BACK /go/src/casdoor/conf/app.conf ./conf/app.conf
COPY --from=FRONT /web/build ./web/build
COPY --from=STATIC /static/img ./web/build/img
# WSSO branding: override the default Casdoor logo with our own
COPY ./web/branding/wsso-logo_1185x256.png ./web/build/img/wsso-logo_1185x256.png
COPY ./web/branding/wsso-logo_1185x256_dark.png ./web/build/img/wsso-logo_1185x256_dark.png
COPY ./web/branding/wsso-favicon.png ./web/build/img/wsso-favicon.png
COPY ./web/branding/wsso-favicon.png ./web/build/img/favicon.png
COPY ./web/branding/wsso-favicon.ico ./web/build/img/casbin/favicon.ico
COPY --from=STATIC /static/flag-icons ./web/build/flag-icons
COPY --from=STATIC /static/casdoor ./web/build/casdoor
COPY --from=STATIC /static/site/casdoor ./web/build/site/casdoor
ENV staticBaseUrl=""
COPY --from=BACK /go/src/casdoor/LICENSE ./LICENSE
COPY --from=BACK /go/src/casdoor/ee/LICENSE ./ee/LICENSE

HEALTHCHECK --interval=10s --timeout=5s --start-period=60s --retries=3 \
    CMD curl -fsS "http://127.0.0.1:${httpport:-8000}/api/health" > /dev/null || exit 1

ENTRYPOINT ["/bin/bash"]
CMD ["/docker-entrypoint.sh"]
